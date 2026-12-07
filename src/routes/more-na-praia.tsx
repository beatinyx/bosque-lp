import { createFileRoute } from "@tanstack/react-router";

import { Footer } from "../components/more-na-praia/Footer";
import { HeroBanner } from "../components/more-na-praia/HeroBanner";
import { IntroSection } from "../components/more-na-praia/IntroSection";
import { ProductCard } from "../components/more-na-praia/ProductCard";
import { PRODUCTS } from "../components/more-na-praia/products";
import { VictaSection } from "../components/more-na-praia/VictaSection";
import pageCss from "../components/more-na-praia/more-na-praia.css?url";

const TITLE = "More na praia | VICTA";
const DESCRIPTION =
  "Empreendimentos VICTA perto do mar: Hype e Atlântico na Praia do Futuro, Vista Coqueiral e Vibe no Cumbuco. Condomínios clube com lazer entregue equipado e decorado.";

export const Route = createFileRoute("/more-na-praia")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/more-na-praia" },
      { property: "og:image", content: "/video/more-na-praia/hero-poster.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "/more-na-praia" },
      /*
       * Esta LP veio pronta de outro projeto (cozy-coder-s-corner), em CSS puro
       * e não em Tailwind — o arquivo dela só entra nesta rota. Ver a nota no
       * topo de more-na-praia.css.
       */
      { rel: "stylesheet", href: pageCss },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&display=swap",
      },
    ],
  }),
  component: MoreNaPraia,
});

function MoreNaPraia() {
  return (
    <div className="lp-more-na-praia">
      <HeroBanner />

      <div className="green-flow">
        <IntroSection />
      </div>

      <section className="products-fold">
        <h2 className="products__title">Conheça nossos empreendimentos</h2>

        <div className="products">
          {PRODUCTS.map((p) => (
            <ProductCard data={p} key={p.id} />
          ))}
        </div>
      </section>

      <VictaSection />
      <Footer />
    </div>
  );
}
