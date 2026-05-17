// ── Phase 2 Canvas — wires all section variations into one Design Canvas ──

function PhaseCanvas() {
  const sec = (title, subtitle) => ({ title, subtitle });

  const labels = ['V1 · Still / Centered', 'V2 · Micro / Asymmetric', 'V3 · Strong / Cinema'];

  return (
    <DesignCanvas
      title="ShowYourself.me — Phase 2"
      subtitle="10 Sektionen × 3 Versionen · strict B/W · Geist · luftig"
    >
      {/* 01 Hero */}
      <DCSection id="01-hero" title="01 — Hero" subtitle="Erster Eindruck · Ader-Animation">
        <DCArtboard id="hero-v1" label={labels[0]} width={HERO_W} height={HERO_H}>
          <HeroV1 />
        </DCArtboard>
        <DCArtboard id="hero-v2" label={labels[1]} width={HERO_W} height={HERO_H}>
          <HeroV2 />
        </DCArtboard>
        <DCArtboard id="hero-v3" label={labels[2]} width={HERO_W} height={HERO_H}>
          <HeroV3 />
        </DCArtboard>
      </DCSection>

      {/* 02 Statement */}
      <DCSection id="02-statement" title="02 — Statement" subtitle="Sticky Word Reveal · Mechanik auto-loop">
        <DCArtboard id="stmt-v1" label={labels[0]} width={STMT_W} height={STMT_H}>
          <StatementV1 />
        </DCArtboard>
        <DCArtboard id="stmt-v2" label={labels[1]} width={STMT_W} height={STMT_H}>
          <StatementV2 />
        </DCArtboard>
        <DCArtboard id="stmt-v3" label={labels[2]} width={STMT_W} height={STMT_H}>
          <StatementV3 />
        </DCArtboard>
      </DCSection>

      {/* 03 Audit */}
      <DCSection id="03-audit" title="03 — Audit" subtitle="Niedrigschwelliger Einstieg · Gratis Audit">
        <DCArtboard id="audit-v1" label={labels[0]} width={AUDIT_W} height={AUDIT_H}>
          <AuditV1 />
        </DCArtboard>
        <DCArtboard id="audit-v2" label={labels[1]} width={AUDIT_W} height={AUDIT_H}>
          <AuditV2 />
        </DCArtboard>
        <DCArtboard id="audit-v3" label={labels[2]} width={AUDIT_W} height={AUDIT_H}>
          <AuditV3 />
        </DCArtboard>
      </DCSection>

      {/* 04 Transformation */}
      <DCSection id="04-transformation" title="04 — Transformation" subtitle="Before/After · typographische Mockups (kein Bild)">
        <DCArtboard id="tx-v1" label={labels[0]} width={TX_W} height={TX_H}>
          <TransformationV1 />
        </DCArtboard>
        <DCArtboard id="tx-v2" label={labels[1]} width={TX_W} height={TX_H}>
          <TransformationV2 />
        </DCArtboard>
        <DCArtboard id="tx-v3" label={labels[2]} width={TX_W} height={TX_H}>
          <TransformationV3 />
        </DCArtboard>
      </DCSection>

      {/* 05 Drei Wege */}
      <DCSection id="05-drei-wege" title="05 — Drei Wege" subtitle="Positionierung · Baukasten ↔ ShowYourself ↔ Agentur">
        <DCArtboard id="dw-v1" label={labels[0]} width={DW_W} height={DW_H}>
          <DreiWegeV1 />
        </DCArtboard>
        <DCArtboard id="dw-v2" label={labels[1]} width={DW_W} height={DW_H}>
          <DreiWegeV2 />
        </DCArtboard>
        <DCArtboard id="dw-v3" label={labels[2]} width={DW_W} height={DW_H}>
          <DreiWegeV3 />
        </DCArtboard>
      </DCSection>

      {/* 06 Leistungen */}
      <DCSection id="06-leistungen" title="06 — Leistungen" subtitle="Web · Branding · Foto · Video">
        <DCArtboard id="lst-v1" label={labels[0]} width={LST_W} height={LST_H}>
          <LeistungenV1 />
        </DCArtboard>
        <DCArtboard id="lst-v2" label={labels[1]} width={LST_W} height={LST_H}>
          <LeistungenV2 />
        </DCArtboard>
        <DCArtboard id="lst-v3" label={labels[2]} width={LST_W} height={LST_H}>
          <LeistungenV3 />
        </DCArtboard>
      </DCSection>

      {/* 07 Vorgehen */}
      <DCSection id="07-vorgehen" title="07 — Vorgehen / Zeitstrahl" subtitle="Animierter Zeitstrahl · 3 Schritte · Notiz / Klärung / Werk">
        <DCArtboard id="vg-v1" label="V1 · Still / hairline draw-in" width={VG_W} height={VG_H}>
          <VorgehenV1 />
        </DCArtboard>
        <DCArtboard id="vg-v2" label="V2 · Auto-cinema scrubber" width={VG_W} height={VG_H}>
          <VorgehenV2 />
        </DCArtboard>
        <DCArtboard id="vg-v3" label="V3 · Scroll-driven vertical" width={VG_W} height={VG_H_TALL}>
          <VorgehenV3 />
        </DCArtboard>
      </DCSection>

      {/* 08 Studio */}
      <DCSection id="08-studio" title="08 — Studio" subtitle="Wer wir sind · Léan & Niklas">
        <DCArtboard id="st-v1" label={labels[0]} width={ST_W} height={ST_H}>
          <StudioV1 />
        </DCArtboard>
        <DCArtboard id="st-v2" label={labels[1]} width={ST_W} height={ST_H}>
          <StudioV2 />
        </DCArtboard>
        <DCArtboard id="st-v3" label={labels[2]} width={ST_W} height={ST_H}>
          <StudioV3 />
        </DCArtboard>
      </DCSection>

      {/* 09 FAQ — single */}
      <DCSection id="09-faq" title="09 — FAQ" subtitle="Häufige Fragen · Accordion · 1 Version">
        <DCArtboard id="faq" label="Accordion" width={FAQ_W} height={FAQ_H}>
          <FAQ />
        </DCArtboard>
      </DCSection>

      {/* 10 Kontakt — 3 Versionen */}
      <DCSection id="10-kontakt" title="10 — Kontakt" subtitle="Brief · Chat · Big-Mail — 3 Versionen">
        <DCArtboard id="kt-v1" label="V1 · Brief / Lückentext"   width={KT_W} height={KT_H}>
          <KontaktV1 />
        </DCArtboard>
        <DCArtboard id="kt-v2" label="V2 · One-by-one Chat-Form" width={KT_W} height={KT_H}>
          <KontaktV2 />
        </DCArtboard>
        <DCArtboard id="kt-v3" label="V3 · Big mailto / no form" width={KT_W} height={KT_H}>
          <KontaktV3 />
        </DCArtboard>
      </DCSection>

      {/* Footer — single */}
      <DCSection id="footer" title="Footer" subtitle="Editorial · inverse SW">
        <DCArtboard id="ft" label="Footer" width={FT_W} height={FT_H}>
          <Footer />
        </DCArtboard>
      </DCSection>

      <DCPostIt top={40} right={40} rotate={-1.4} width={240}>
        <b>Alle 10 Sektionen + Footer</b><br/>
        06–08 mit je 3 Versionen · 09, 10 + Footer als Einzelversion.
      </DCPostIt>
    </DesignCanvas>
  );
}

const root = ReactDOM.createRoot(document.getElementById('cv-root'));
root.render(<PhaseCanvas />);
