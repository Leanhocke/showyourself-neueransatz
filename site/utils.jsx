// ── Shared utilities ────────────────────────────────────
//   · CountUp number animation (in-view triggered)
//   · syState + useSyState (lightweight global state for tweaks → sections)
//   · AderAccent — mounts an ader canvas inside a relatively-positioned wrapper
//   · AderBand   — full-bleed thin band wrapping AderAccent

// ── Global state shared between Tweaks panel and sections ──
window.syState = window.syState || {
  aderBand:    true,
  aderKontakt: true,
  aderFooter:  true,
};
function setSyState(patch) {
  window.syState = { ...window.syState, ...patch };
  window.dispatchEvent(new Event('sy-state-change'));
}
function useSyState() {
  const [, force] = React.useReducer((x) => x + 1, 0);
  React.useEffect(() => {
    const handler = () => force();
    window.addEventListener('sy-state-change', handler);
    return () => window.removeEventListener('sy-state-change', handler);
  }, []);
  return window.syState;
}

// ── CountUp ────────────────────────────────────────────
function CountUp({ to, from = 0, duration = 1400, format }) {
  const ref = React.useRef(null);
  const [val, setVal] = React.useState(from);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVal(to);
      return;
    }
    let raf;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        const start = performance.now();
        const loop = (t) => {
          const p = Math.min(1, (t - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3); // ease-out cubic
          setVal(from + (to - from) * eased);
          if (p < 1) raf = requestAnimationFrame(loop);
          else setVal(to);
        };
        raf = requestAnimationFrame(loop);
        obs.disconnect();
      }
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => { obs.disconnect(); raf && cancelAnimationFrame(raf); };
  }, [to, from, duration]);

  const display = format ? format(val) : Math.round(val);
  return <span ref={ref}>{display}</span>;
}

// ── AderAccent — places an ader canvas inside its parent (which must be
//    position:relative). Mount/unmount based on `enabled`. ──
function AderAccent({
  enabled = true, mode = 'vein', calm = true,
  dotColor = 'rgba(0,0,0,0.10)', opacity = 1,
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!enabled || !ref.current || !window.createAder) return;
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;';
    ref.current.appendChild(canvas);
    const inst = window.createAder(canvas, { mode, dotColor, opacity, calm });
    return () => {
      try { inst && inst.destroy && inst.destroy(); } catch {}
      try { canvas.remove(); } catch {}
    };
  }, [enabled, mode, calm, dotColor, opacity]);
  if (!enabled) return null;
  return <div ref={ref} style={{position:'absolute', inset:0, pointerEvents:'none'}} />;
}

// ── AderBand — full-bleed thin horizontal vein-band ──
function AderBand({ enabled = true, height = 140, dotColor = 'rgba(0,0,0,0.12)' }) {
  if (!enabled) return null;
  return (
    <div style={{position:'relative', width:'100%', height, overflow:'hidden'}}>
      <AderAccent mode="vein" calm dotColor={dotColor} />
    </div>
  );
}

Object.assign(window, { CountUp, AderAccent, AderBand, setSyState, useSyState });
