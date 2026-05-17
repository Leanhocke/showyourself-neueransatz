// ── Tweaks for the live site ────────────────────────────
// Controls:
//   · Statement-Scroll-Geschwindigkeit  → wrapper height
//   · Globale Animation                  → body[data-anim]
//   · Vorgehen-Schrittbreite             → CSS var

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "stmtHeightVh":  220,
  "anim":          "lift",
  "vgStepWidth":   720,
  "aderBand":      true,
  "aderKontakt":   true,
  "aderFooter":    true
}/*EDITMODE-END*/;

function applyTokens(t) {
  const r = document.documentElement.style;
  r.setProperty('--stmt-height-vh', t.stmtHeightVh + 'vh');
  r.setProperty('--vg-step-width',  t.vgStepWidth + 'px');
  document.body.setAttribute('data-anim', t.anim);

  // sync ader toggles into the shared store so sections re-render
  if (typeof window.setSyState === 'function') {
    window.setSyState({
      aderBand:    !!t.aderBand,
      aderKontakt: !!t.aderKontakt,
      aderFooter:  !!t.aderFooter,
    });
  }
}

// Global reveal observer — finds all .reveal / .reveal-num and toggles .in-view
function useGlobalRevealObserver() {
  React.useEffect(() => {
    let obs;
    function attach() {
      if (obs) obs.disconnect();
      obs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) e.target.classList.add('in-view');
        });
      }, { rootMargin: '0px 0px -80px 0px', threshold: 0.12 });
      document.querySelectorAll('.reveal, .reveal-num').forEach(el => {
        if (!el.classList.contains('in-view')) obs.observe(el);
      });
    }
    attach();
    // Re-attach when React re-renders new reveal nodes
    const mo = new MutationObserver(() => attach());
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { obs && obs.disconnect(); mo.disconnect(); };
  }, []);
}

function Tweaks() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  React.useEffect(() => { applyTokens(t); }, [t]);
  useGlobalRevealObserver();

  return (
    <TweaksPanel title="Tweaks · ShowYourself">
      <TweakSection label="02 Statement" />
      <TweakSlider label="Scroll-Speed"
        value={t.stmtHeightVh} min={120} max={400} step={10} unit="vh"
        onChange={(v) => setTweak('stmtHeightVh', v)} />
      <div style={{fontSize:10.5, color:'#5a5650', margin:'-4px 14px 8px',
        fontFamily:'ui-sans-serif,system-ui,sans-serif'}}>
        Höher = langsamerer Reveal (mehr Scroll-Weg pro Wort).
      </div>

      <TweakSection label="Globale Animation" />
      <TweakRadio label="Stil"
        value={t.anim}
        options={['fade', 'lift', 'stagger']}
        onChange={(v) => setTweak('anim', v)} />
      <div style={{fontSize:10.5, color:'#5a5650', margin:'-4px 14px 8px',
        fontFamily:'ui-sans-serif,system-ui,sans-serif'}}>
        <b style={{color:'#29261b'}}>Fade</b> ruhig · <b style={{color:'#29261b'}}>Lift</b> Aufwärtsbewegung ·
        <b style={{color:'#29261b'}}> Stagger</b> sequenziert (Zahlen poppen).
      </div>

      <TweakSection label="07 Vorgehen" />
      <TweakSlider label="Schritt-Breite"
        value={t.vgStepWidth} min={420} max={1000} step={20} unit="px"
        onChange={(v) => setTweak('vgStepWidth', v)} />

      <TweakSection label="Ader-Akzente" />
      <TweakToggle label="Vein-Band 03 ↔ 04"
        value={t.aderBand}    onChange={(v) => setTweak('aderBand', v)} />
      <TweakToggle label="Kontakt-Frage"
        value={t.aderKontakt} onChange={(v) => setTweak('aderKontakt', v)} />
      <TweakToggle label="Footer-Puls"
        value={t.aderFooter}  onChange={(v) => setTweak('aderFooter', v)} />
    </TweaksPanel>
  );
}

// Apply once on load so the page looks right even before Tweaks open
applyTokens(TWEAK_DEFAULTS);

Object.assign(window, { Tweaks });
