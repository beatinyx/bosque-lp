import { IconArrowRight } from "./icons";

export function IntroSection() {
  return (
    <section className="intro">
      <div className="mnp-container intro__grid">
        <div className="intro__content">
          <span className="intro__eyebrow">Apartamentos na praia</span>
          <h2 className="intro__title">
            Morar <span className="intro__title--em">perto do mar</span> muda a forma de viver
          </h2>
          <p className="intro__text">
            Dias mais leves, finais de semana sem pressa e a praia sempre por perto.
          </p>
          <p className="intro__text">
            A Victa cria empreendimentos que tornam esse estilo de vida possível. Escolha onde a
            sua próxima história começa.
          </p>

          <a className="intro__cta" href="#inicio">
            Quero meu apê na praia
            <IconArrowRight className="intro__ctaIcon" width="18" height="18" />
          </a>
        </div>

        <div className="intro__media">
          <img src="/images/more-na-praia/praia-do-cumbuco.webp" alt="Praia do Cumbuco" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
