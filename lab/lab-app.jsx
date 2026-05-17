// Lab 01 — Type & Rhythm
// Controls font direction, weights, tracking, sizes, and section rhythm.
// All applied as CSS custom properties on :root.

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "direction":       "C",
  "displayWeight":   200,
  "bodyWeight":      300,
  "displayTrack":   -2.5,
  "bodyTrack":       0,
  "labelTrack":      20,
  "labelCase":       "uppercase",
  "heroItalic":      false,
  "heroSize":        90,
  "sectionSize":     50,
  "bodySize":        16,
  "labelSize":       11,
  "sectionPad":      160,
  "containerMax":    1180,
  "showAder":        true,
  "aderOpacity":     80
}/*EDITMODE-END*/;

// Direction presets — choosing a direction resets the relevant tokens.
const DIRECTIONS = {
  A: {
    name: "Instrument",
    sub: "Editorial-Serif Display · Sans Body",
    fontDisplay: '"Instrument Serif", Georgia, serif',
    fontBody:    '"Geist", ui-sans-serif, system-ui, sans-serif',
    fontLabel:   '"Geist Mono", "IBM Plex Mono", monospace',
    displayWeight: 400, bodyWeight: 300,
    displayTrack: -1.5, bodyTrack: 0, labelTrack: 22,
    heroItalic: true,
  },
  B: {
    name: "Newsreader",
    sub: "Optical Serif · Magazin-klassisch",
    fontDisplay: '"Newsreader", Georgia, serif',
    fontBody:    '"Newsreader", Georgia, serif',
    fontLabel:   '"IBM Plex Mono", "Geist Mono", monospace',
    displayWeight: 300, bodyWeight: 300,
    displayTrack: -0.8, bodyTrack: 0, labelTrack: 18,
    heroItalic: false,
  },
  C: {
    name: "Geist",
    sub: "All-Sans · Swiss · sehr dünn",
    fontDisplay: '"Geist", ui-sans-serif, system-ui, sans-serif',
    fontBody:    '"Geist", ui-sans-serif, system-ui, sans-serif',
    fontLabel:   '"Geist Mono", "IBM Plex Mono", monospace',
    displayWeight: 200, bodyWeight: 300,
    displayTrack: -1, bodyTrack: 0, labelTrack: 20,
    heroItalic: false,
  },
  D: {
    name: "Mono",
    sub: "Mono-Display · brutalist-editorial",
    fontDisplay: '"Geist Mono", "IBM Plex Mono", monospace',
    fontBody:    '"Geist", ui-sans-serif, system-ui, sans-serif',
    fontLabel:   '"Geist Mono", "IBM Plex Mono", monospace',
    displayWeight: 300, bodyWeight: 300,
    displayTrack: 0, bodyTrack: 0, labelTrack: 22,
    heroItalic: false,
  },
};

function applyTokens(t) {
  const dir = DIRECTIONS[t.direction] || DIRECTIONS.A;
  const r = document.documentElement.style;

  r.setProperty('--font-display', dir.fontDisplay);
  r.setProperty('--font-body',    dir.fontBody);
  r.setProperty('--font-label',   dir.fontLabel);

  r.setProperty('--display-weight', t.displayWeight);
  r.setProperty('--body-weight',    t.bodyWeight);

  r.setProperty('--display-track', (t.displayTrack / 100) + 'em');
  r.setProperty('--body-track',    (t.bodyTrack / 100) + 'em');
  r.setProperty('--label-track',   (t.labelTrack / 100) + 'em');

  r.setProperty('--label-case', t.labelCase);
  r.setProperty('--display-italic-style', t.heroItalic ? 'italic' : 'normal');

  r.setProperty('--hero-size',    t.heroSize + 'px');
  r.setProperty('--section-size', t.sectionSize + 'px');
  r.setProperty('--body-size',    t.bodySize + 'px');
  r.setProperty('--label-size',   t.labelSize + 'px');

  r.setProperty('--section-pad', t.sectionPad + 'px');
  r.setProperty('--container-max', t.containerMax + 'px');

  r.setProperty('--ader-opacity', (t.showAder ? t.aderOpacity / 100 : 0));

  // labels reflect numbers in type-scale meta
  const setTxt = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = v; };
  setTxt('lbl-h1',   t.heroSize    + ' / 102 · ' + dir.name);
  setTxt('lbl-h2',   t.sectionSize + ' / 110');
  setTxt('lbl-body', t.bodySize    + ' / 155');
}

// Manage the ader instance — re-create whenever opacity goes from 0→>0, destroy at 0.
let aderInst = null;
function syncAder(show) {
  const stage = document.getElementById('ader-stage');
  if (!stage) return;
  if (show && !aderInst) {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;';
    stage.appendChild(canvas);
    aderInst = window.createAder(canvas, {
      mode: 'hero',
      dotColor: 'rgba(0, 0, 0, 0.16)',
      opacity: 1,
      calm: false,
    });
  } else if (!show && aderInst) {
    aderInst.destroy && aderInst.destroy();
    aderInst = null;
    stage.innerHTML = '';
  }
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Apply preset whenever direction changes
  React.useEffect(() => {
    const dir = DIRECTIONS[t.direction];
    if (!dir) return;
    setTweak({
      displayWeight: dir.displayWeight,
      bodyWeight:    dir.bodyWeight,
      displayTrack:  dir.displayTrack,
      bodyTrack:     dir.bodyTrack,
      labelTrack:    dir.labelTrack,
      heroItalic:    dir.heroItalic,
    });
    // eslint-disable-next-line
  }, [t.direction]);

  React.useEffect(() => { applyTokens(t); }, [t]);
  React.useEffect(() => { syncAder(t.showAder); }, [t.showAder]);

  return (
    <TweaksPanel title="Tweaks · Type & Rhythm">
      <TweakSection label="Direction" />
      <TweakRadio  label="Font set"
        value={t.direction}
        options={['A', 'B', 'C', 'D']}
        onChange={(v) => setTweak('direction', v)} />
      <div style={{
        fontSize:11, lineHeight:1.4, color:'#5a5650',
        margin:'-4px 14px 10px', fontFamily:'ui-sans-serif,system-ui,sans-serif'
      }}>
        <b style={{color:'#29261b'}}>{DIRECTIONS[t.direction].name}</b> — {DIRECTIONS[t.direction].sub}
      </div>

      <TweakSection label="Display" />
      <TweakSlider label="Weight"   value={t.displayWeight}
        min={100} max={700} step={50}
        onChange={(v) => setTweak('displayWeight', v)} />
      <TweakSlider label="Tracking" value={t.displayTrack}
        min={-4} max={20} step={0.5} unit="·1/100em"
        onChange={(v) => setTweak('displayTrack', v)} />
      <TweakToggle label="Italic"   value={t.heroItalic}
        onChange={(v) => setTweak('heroItalic', v)} />

      <TweakSection label="Body" />
      <TweakSlider label="Weight"   value={t.bodyWeight}
        min={100} max={500} step={50}
        onChange={(v) => setTweak('bodyWeight', v)} />
      <TweakSlider label="Tracking" value={t.bodyTrack}
        min={-2} max={6} step={0.25} unit="·1/100em"
        onChange={(v) => setTweak('bodyTrack', v)} />

      <TweakSection label="Label / Eyebrow" />
      <TweakSlider label="Tracking" value={t.labelTrack}
        min={0} max={40} step={1} unit="·1/100em"
        onChange={(v) => setTweak('labelTrack', v)} />
      <TweakRadio label="Case"
        value={t.labelCase}
        options={['uppercase', 'none']}
        onChange={(v) => setTweak('labelCase', v)} />

      <TweakSection label="Scale" />
      <TweakSlider label="Hero size"    value={t.heroSize}    min={36} max={120} step={2} unit="px"
        onChange={(v) => setTweak('heroSize', v)} />
      <TweakSlider label="Section size" value={t.sectionSize} min={24} max={84} step={2} unit="px"
        onChange={(v) => setTweak('sectionSize', v)} />
      <TweakSlider label="Body size"    value={t.bodySize}    min={14} max={22} step={1} unit="px"
        onChange={(v) => setTweak('bodySize', v)} />
      <TweakSlider label="Label size"   value={t.labelSize}   min={9}  max={14} step={1} unit="px"
        onChange={(v) => setTweak('labelSize', v)} />

      <TweakSection label="Rhythm" />
      <TweakSlider label="Section pad"  value={t.sectionPad}  min={64} max={320} step={8} unit="px"
        onChange={(v) => setTweak('sectionPad', v)} />
      <TweakSlider label="Container"    value={t.containerMax} min={960} max={1600} step={20} unit="px"
        onChange={(v) => setTweak('containerMax', v)} />

      <TweakSection label="Hero animation" />
      <TweakToggle label="Show ader"    value={t.showAder}
        onChange={(v) => setTweak('showAder', v)} />
      <TweakSlider label="Ader opacity" value={t.aderOpacity} min={0} max={100} step={5} unit="%"
        onChange={(v) => setTweak('aderOpacity', v)} />
    </TweaksPanel>
  );
}

const root = ReactDOM.createRoot(document.getElementById('tweaks-root'));
root.render(<App />);

// Apply once on load so the page looks right even before tweaks open
applyTokens(TWEAK_DEFAULTS);
syncAder(TWEAK_DEFAULTS.showAder);
