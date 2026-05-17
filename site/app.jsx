// ── ShowYourself.me — Main app composition ─────────────────

function SiteNav() {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <nav className={`site-nav ${scrolled ? 'is-scrolled' : ''}`} data-screen-label="Nav">
      <a href="#top" className="site-nav__logo">SHOWYOURSELF.ME</a>
      <div className="site-nav__links">
        <a href="#leistungen">Leistungen</a>
        <a href="#vorgehen">Prozess</a>
        <a href="#studio">Studio</a>
        <a href="#faq">FAQ</a>
        <a href="#audit">Gratis Audit</a>
      </div>
      <a href="#kontakt" className="site-nav__cta">Gespräch buchen</a>
    </nav>
  );
}

function Site() {
  const sy = useSyState();
  return (
    <div className="sy" id="top">
      <SiteNav />
      <Hero />
      <Statement />
      <Audit />
      <AderBand enabled={sy.aderBand} height={140} />
      <Transformation />
      <DreiWege />
      <Leistungen />
      <Vorgehen />
      <Studio />
      <FAQ />
      <Kontakt />
      <SiteFooter />
      <Tweaks />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Site />);
