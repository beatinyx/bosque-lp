import { LeadForm } from "./LeadForm";

export function HeroBanner() {
  return (
    <header className="hero-banner" id="inicio">
      <video
        className="hero-banner__video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/video/more-na-praia/hero-poster.jpg"
      >
        <source src="/video/more-na-praia/hero.webm" type="video/webm" />
        <source src="/video/more-na-praia/hero.mp4" type="video/mp4" />
      </video>
      <div className="hero-banner__overlay" />

      <div className="mnp-container hero-banner__inner">
        <div className="hero-banner__copy">
          <img
            src="/images/victa/logo-victa-verde-claro.png"
            alt="VICTA"
            className="hero-banner__logo"
            fetchPriority="high"
          />
          <h1 className="hero-banner__title">
            More a <span className="hero-banner__title--em">poucos metros do mar</span>
          </h1>
        </div>

        <div className="hero-banner__formCard">
          <h2 className="hero-banner__formTitle">
            Seu apartamento na praia
            <br />
            está aqui
          </h2>
          <LeadForm />
        </div>
      </div>
    </header>
  );
}
