// ── FAQ (Accordion, one open) ────────────────────────────

const FAQ_ITEMS = [
{ q: 'Was kostet eine Website bei euch?',
  a: 'Kommt drauf an. Wir sind zwischen Baukasten (€) und Premium-Agentur (€€€€) — bei uns liegst du im mittleren vierstelligen bis unteren fünfstelligen Bereich. Genaues kommt nach der Klärung, nicht aus einem Konfigurator.' },
{ q: 'Wie lange dauert ein Projekt?',
  a: '3–6 Wochen ab Briefing-Abschluss. In zweiwöchigen Sprints, mit Zwischenständen alle paar Tage. Wenn es schneller gehen muss: sagen, wir schauen.' },
{ q: 'Ich habe noch keine Bilder / Texte — ist das ein Problem?',
  a: 'Nein. Wir schreiben mit dir, fotografieren mit dir, drehen mit dir. Genau dafür ist das Studio gebaut: Strategie, Stimme, Foto und Bewegtbild aus einer Hand.' },
{ q: 'Macht ihr auch nur Branding oder nur Web?',
  a: 'Ja. Aber: die Disziplinen wirken zusammen besser. Wenn du schon ein gutes Branding hast, machen wir die Site. Wenn du eine Site brauchst und das Branding wackelt, sagen wir das ehrlich.' },
{ q: 'Was passiert nach dem Launch?',
  a: 'Übergabe, kurzer Care-Zeitraum, dann optional Wartung. Wir bauen so, dass du Inhalte selbst pflegen kannst — kein Vendor-Lock-in, keine Geiselhaft.' },
{ q: 'Arbeitet ihr auch außerhalb von Nürnberg?',
  a: 'Ja. Wir sind hier zuhause, aber arbeiten remote für ganz DACH. Klärung machen wir gerne vor Ort, wenn du in Reichweite bist — das spart eine Mail-Schleife.' }];


function FAQ() {
  const [open, setOpen] = React.useState(0);
  return (
    <section className="site-section" id="faq" data-screen-label="09 FAQ">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 96 }}>
          {/* Left intro */}
          <div style={{ display: 'grid', gap: 24, alignContent: 'start' }}>
            <span className="sy-eyebrow">09 — FAQ</span>
            <h2 className="sy-section-h">
              Häufige <em>Fragen</em>.
            </h2>
            <p className="sy-lead">
              Was wir am häufigsten gefragt werden — wenn was fehlt, schreib uns einfach.
            </p>
            <div style={{ marginTop: 24, paddingTop: 24, borderTop: '1px solid var(--hair)',
              display: 'flex', flexDirection: 'column', gap: 14 }}>
              <span className="sy-label">Direkt</span>
              <span className="sy-body" style={{ color: 'var(--ink)' }}>info@showyourself.me</span>
            </div>
          </div>

          {/* Right accordion */}
          <div style={{ display: 'flex', flexDirection: 'column', borderTop: '1px solid var(--ink)' }}>
            {FAQ_ITEMS.map((it, i) => {
              const isOpen = i === open;
              return (
                <div key={i} style={{ borderBottom: '1px solid var(--hair)' }}>
                  <button onClick={() => setOpen(isOpen ? -1 : i)} style={{
                    width: '100%', background: 'transparent', border: 'none', textAlign: 'left',
                    padding: '22px 0', cursor: 'pointer',
                    display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: 24, alignItems: 'baseline',
                    fontFamily: 'inherit'
                  }}>
                    <span style={{ fontFamily: 'var(--font-label)', fontSize: 11,
                      letterSpacing: '0.22em', textTransform: 'uppercase',
                      color: isOpen ? 'var(--ink)' : 'var(--mute)' }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 style={{
                      fontFamily: 'var(--font-display)', fontWeight: 200,
                      fontSize: 22, lineHeight: 1.3, letterSpacing: '-0.01em',
                      color: 'var(--ink)'
                    }}>{it.q}</h3>
                    <span style={{ fontFamily: 'var(--font-label)', fontSize: 18, color: 'var(--ink)',
                      transition: 'transform .3s ease',
                      transform: isOpen ? 'rotate(45deg)' : 'rotate(0)' }}>+</span>
                  </button>
                  <div style={{
                    display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: 24,
                    maxHeight: isOpen ? 300 : 0, overflow: 'hidden',
                    transition: 'max-height .4s ease, padding .4s ease',
                    paddingBottom: isOpen ? 26 : 0
                  }}>
                    <span></span>
                    <p className="sy-body" style={{ fontSize: 15, lineHeight: 1.65, maxWidth: '56ch' }}>
                      {it.a}
                    </p>
                    <span></span>
                  </div>
                </div>);

            })}
          </div>
        </div>
      </div>
    </section>);

}

Object.assign(window, { FAQ });