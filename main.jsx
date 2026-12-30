import { createRoot } from 'react-dom/client'
import labLogo from './assets/pv-cal-lab.jpeg'
import electricLogo from './assets/pv-electric.jpeg'
import scope from './assets/scope.pdf'
import certificate from './assets/certificate.pdf'
import './styles.css'

function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <div className="top"><div className="wrap mx-auto top-inner"><span>Calibration &amp; manufacturing</span><a href="#accreditation">Accreditation documents <span aria-hidden="true">↗</span></a></div></div>
      <header className="header">
        <div className="wrap mx-auto navigation">
          <a className="brand" href="#home" aria-label="PV Cal Lab home"><img src={labLogo} alt="PV Cal Lab" width="242" height="169" /></a>
          <nav aria-label="Main navigation">
            <a href="#about">About</a>
            <a href="#calibration">Calibration</a>
            <a href="#accreditation">Accreditation</a>
            <a className="nav-electric" href="#electric">PV Electric <span aria-hidden="true">↗</span></a>
          </nav>
        </div>
      </header>
      <main id="main">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="wrap mx-auto flex min-h-[460px] flex-col items-start justify-center py-[70px] min-[761px]:min-h-[530px]">
            <p className="eyebrow">PV Cal Lab</p>
            <h1 id="hero-title">Precision in<br /><em>every measurement.</em></h1>
            <p className="hero-copy">Industrial instrument calibration from our NABL-accredited laboratory in Vasundhara, Ghaziabad.</p>
            <div className="flex flex-wrap gap-3"><a className="button primary" href="#calibration">Explore calibration <span aria-hidden="true">→</span></a><a className="button outline" href="#accreditation">View accreditation</a></div>
          </div>
        </section>
        <div className="jump">
          <div className="wrap mx-auto grid min-[761px]:grid-cols-3">
            <a href="#calibration"><span className="symbol" aria-hidden="true">∿</span><span><strong>Calibration services</strong><small>Instrument calibration</small></span><span className="ml-auto text-[#1468a0]" aria-hidden="true">↗</span></a>
            <a href="#accreditation"><span className="symbol" aria-hidden="true">▤</span><span><strong>Accreditation</strong><small>Certificate and scope</small></span><span className="ml-auto text-[#1468a0]" aria-hidden="true">↗</span></a>
            <a href="#electric"><span className="symbol gold" aria-hidden="true">ϟ</span><span><strong>PV Electric</strong><small>Manufacturing</small></span><span className="ml-auto text-[#1468a0]" aria-hidden="true">↗</span></a>
          </div>
        </div>
        <section className="section wrap mx-auto grid items-center gap-[clamp(24px,6vw,90px)] min-[761px]:grid-cols-2" id="about" aria-labelledby="about-title">
          <div><p className="eyebrow">About us</p><h2 id="about-title">PV Cal Lab &amp;<br /> PV Electric</h2></div>
          <div className="section-copy"><p>PV Calibration Laboratory Private Limited provides calibration services for instruments used in industry. PV Electric manufactures bath and battery products.</p><a className="inline-link" href="#electric">Explore PV Electric <span aria-hidden="true">→</span></a></div>
        </section>
        <section className="section light" id="calibration" aria-labelledby="cal-title">
          <div className="wrap mx-auto grid items-center gap-[clamp(24px,6vw,90px)] min-[761px]:grid-cols-2">
            <div><p className="eyebrow">Calibration services</p><h2 id="cal-title">Find the right calibration for your instrument.</h2></div>
            <div className="section-copy"><p>Our scope includes electrotechnical calibration. Consult the scope document for covered instruments, measurement ranges, and calibration methods.</p><a className="button dark" href={scope}>Read the scope <span aria-hidden="true">↗</span><small>PDF</small></a></div>
          </div>
        </section>
        <section className="section wrap mx-auto" id="accreditation" aria-labelledby="docs-title">
          <p className="eyebrow">PV Cal Lab</p><h2 id="docs-title">Accreditation documents</h2>
          <p className="accreditation-copy">NABL accreditation for calibration under ISO/IEC 17025:2017. Certificate <strong>NABLC1026UP05047</strong> is valid through <time dateTime="2030-08-26">26 August 2030</time>, subject to the terms of accreditation.</p>
          <div className="docs mt-[26px] grid gap-[18px] min-[761px]:grid-cols-2">
            <a href={certificate}><span><strong>Accreditation certificate</strong><small>View PDF</small></span><span className="ml-auto text-[#1468a0]" aria-hidden="true">↗</span></a>
            <a href={scope}><span><strong>Scope of accreditation</strong><small>View PDF</small></span><span className="ml-auto text-[#1468a0]" aria-hidden="true">↗</span></a>
          </div>
        </section>
        <section className="section electric" id="electric" aria-labelledby="electric-title">
          <div className="wrap mx-auto grid items-center gap-[clamp(24px,6vw,90px)] min-[761px]:grid-cols-2">
            <div><p className="eyebrow">Manufacturing</p><h2 id="electric-title">PV Electric</h2><p>Manufacturing for bath and battery products.</p></div>
            <div className="electric-logo grid min-h-[150px] place-items-center rounded-lg border border-[#e9dbc1] bg-white"><img src={electricLogo} alt="PV Electric" width="146" height="63" /></div>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap mx-auto footer-inner">
          <div><strong>PV Calibration Laboratory Private Limited</strong><address>16SCP-38, Sector 16A, Vasundhara, Ghaziabad, Uttar Pradesh, India</address></div>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
