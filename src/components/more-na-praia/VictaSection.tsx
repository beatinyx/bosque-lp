export function VictaSection() {
  return (
    <section className="victa">
      <div className="mnp-container victa__grid">
        <div className="victa__content">
          <h2 className="victa__title">
            Sua nova
            <br />
            história
            <br />
            <strong>merece ser</strong>
            <br />
            <img src="/images/victa/logo-victa-verde-escuro.svg" alt="VICTA" className="victa__logo" />
          </h2>

          <p className="victa__desc">
            Somos protagonistas da transformação e apaixonados por potencializar vidas e realizar
            sonhos. Carregamos em <strong>nosso DNA</strong> a dedicação, o comprometimento e o amor
            pelo que fazemos. O sentimento de gratidão e felicidade de quem adquire um lugar para
            chamar de seu é o <strong>nosso maior triunfo</strong>.
          </p>

          <img
            src="/images/victa/victa-big-numbers.png"
            alt="+9.200 unidades lançadas, +7.200 vendidas, +3.100 em construção e +4.970 entregues"
            className="victa__numbers"
            loading="lazy"
          />
        </div>

        <div className="victa__media">
          <img src="/images/victa/humanizacao-victa.png" alt="Humanização VICTA" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
