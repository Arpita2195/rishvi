import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import Hero from "./Hero";
import IntroReveal from "./IntroReveal";
import FeaturedServices from "./FeaturedServices";
import AboutUs from "./AboutUs";
import ClientsAndStats from "./ClientsAndStats";
import ProductsSection from "./ProductsSection";
import FaqSection from "./FaqSection";
import LinnworksPartner from "./LinnworksPartner";
import TestimonialsSection from "./TestimonialsSection";
import TechnologiesSection from "./TechnologiesSection";
import NewsSection from "./NewsSection";
import CertificationSection from "./CertificationSection";
import CtaSection from "./CtaSection";
import Footer from "./Footer";
import useAnimations from "./useAnimations";
import * as d from "./data";

const url = (h) => (/^(http|mailto|tel)/.test(h) ? h : d.site + h);
const Img = ({ f, alt = "", ...r }) => (
  <img src={d.imgUrl(f)} alt={alt} loading="lazy" {...r} />
);
const Btn = ({ to, children }) => (
  <a className="btn" href={url(to)}>
    {children}
  </a>
);
const Title = ({ small, children, sub }) => (
  <div className="title head">
    {small && <p className="kicker">{small}</p>}
    <h2>{children}</h2>
    {sub && <p>{sub}</p>}
  </div>
);
const Links = ({ list }) =>
  list.map(([t, h]) => (
    <a key={t} href={url(h)}>
      {t}
    </a>
  ));

function Header() {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const updateHeader = () => setStuck(scrollY > 12);
    updateHeader();
    addEventListener("scroll", updateHeader, { passive: true });
    return () => removeEventListener("scroll", updateHeader);
  }, []);
  return (
    <header className={stuck ? "stuck" : ""}>
      <div className="wrap bar">
        <a href="#top">
          <img
            src="/logo.png"
            alt="Rishvi Hyper Commerce"
            width="158"
            height="46"
          />
        </a>
        <button
          className={`toggle${open ? " is-open" : ""}`}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Menu"}
        >
          <span className="toggle-lines" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </button>
        <nav className={open ? "open" : ""}>
          {d.menu.map(([t, h, sub]) => (
            <div className="item" key={t}>
              <a href={url(h)}>
                {t}
                {sub && (
                  <ChevronDown
                    size={13}
                    strokeWidth={2.5}
                    className="nav-caret"
                    aria-hidden="true"
                  />
                )}
              </a>
              {sub && (
                <div className="drop">
                  <Links list={sub} />
                </div>
              )}
            </div>
          ))}
          <a
            className="btn header-support-btn"
            href={url("/linnworks-technical-support/")}
          >
            Support
          </a>
        </nav>
      </div>
    </header>
  );
}

export default function App() {
  const root = useRef(null);
  const heroRef = useRef(null);
  useAnimations(root);
  return (
    <div ref={root} id="top">
      <div className="network">
        <div className="wrap">
          <span className="network-label">Explore More Across Our Network</span>
          <div className="network-logos">
            {d.network.map(([n, h, f]) => (
              <a key={n} href={h} className="network-pill">
                <Img f={f} alt={n} />
              </a>
            ))}
            <a className="network-linn" href={url("/linnacademy-2025/")}>
              Discover Us at Linnacademy
            </a>
          </div>
        </div>
      </div>
      <Header />
      <i className="progress" aria-hidden="true" />
      <main>
        <IntroReveal />
        <Hero ref={heroRef} url={url} />

        <FeaturedServices url={url} />

        <AboutUs url={url} />

        <ClientsAndStats />

        <ProductsSection url={url} />

        <FaqSection />

        <LinnworksPartner url={url} />

        <TestimonialsSection />

        <TechnologiesSection />

        <NewsSection url={url} />

        <CertificationSection />

        <CtaSection url={url} />
      </main>
      <Footer url={url} />
    </div>
  );
}
