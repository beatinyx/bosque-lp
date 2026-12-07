import { IconWhatsApp } from "./icons";

export function Footer() {
  return (
    <footer className="footer">
      <div className="mnp-container footer__inner">
        <img
          src="/images/victa/logo-victa-verde-claro.png"
          alt="VICTA"
          className="footer__logo"
          loading="lazy"
        />
        <span className="footer__site">victa.eng.br</span>
        <a
          className="footer__phone"
          href="https://wa.me/558535123512"
          target="_blank"
          rel="noreferrer"
        >
          <IconWhatsApp width="20" height="20" />
          (85) 3512-3512
        </a>
      </div>

      <div className="mnp-container">
        <p className="footer__legal">
          A partir de R$999,00 referente à unidade 201 TORRE 4 com área privativa construída de
          48,82m². Preço da tabela do mês de junho de 2025. A vendedora reserva-se o direito de
          alterar o preço sem aviso prévio. O memorial de incorporação está registrado na matrícula
          nº 67152 do Ofício P4 nativo de Registro de Imóveis de Caucaia, conforme R.3/67152. As
          imagens são meramente ilustrativas, devendo ser consultado detalhadamente o memorial
          descritivo.
        </p>
      </div>
    </footer>
  );
}
