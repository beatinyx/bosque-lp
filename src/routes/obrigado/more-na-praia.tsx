import { createFileRoute } from "@tanstack/react-router";

import { ThankYou } from "../../components/obrigado/ThankYou";

const TITLE = "Obrigado | More na praia";

export const Route = createFileRoute("/obrigado/more-na-praia")({
  head: () => ({
    meta: [
      { title: TITLE },
      /* Ver a nota sobre `noindex` em obrigado/viver-bosque.tsx. */
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [
      /* A mesma fonte da LP, na mesma URL — ver a nota em obrigado/viver-bosque.tsx. */
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&display=swap",
      },
    ],
  }),
  component: ObrigadoMoreNaPraia,
});

/*
 * A LP é institucional da VICTA, sem produto único: o lockup é o logo da VICTA
 * (o mesmo do hero) e a foto é o quadro de abertura do vídeo do hero, a praia.
 * O CTA usa o verde dos botões da LP (`--mnp-cta`) e o rodapé é o degradê
 * verde, que é o rodapé da própria LP.
 */
function ObrigadoMoreNaPraia() {
  return (
    <ThankYou
      theme="theme-more-na-praia"
      logo={
        <img
          src="/images/victa/logo-victa-verde-claro.png"
          alt="VICTA"
          className="h-auto w-[clamp(150px,16vw,210px)]"
          loading="eager"
        />
      }
      fachada={{
        desktop: "/video/more-na-praia/hero-poster.jpg",
        alt: "Mar e areia da praia",
      }}
      back="/more-na-praia"
      cta="bg-[#6ecc01]"
      footer="gradient"
    />
  );
}
