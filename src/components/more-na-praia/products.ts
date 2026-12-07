type Photo = { src: string; alt: string };

export type Product = {
  id: string;
  name: string;
  /** Cor do card; também alimenta o degradê da base da foto (`--card-bg`). */
  sectionBg: string;
  textColor: string;
  logo: { src: string; alt: string; variant?: "wide" | "tall" | "coqueiral" };
  region: string;
  address: string;
  /** Foto do card e a que aparece por cima dela no hover. */
  image: Photo;
  hoverImage: Photo;
  rooms: { strong: string; text: string };
  sinal: string;
  parcelas: string;
  ctaHref: string;
  /** Texto do botão; sem ele, `CONHECER O <NOME>`. */
  ctaLabel?: string;
};

const IMG = "/images/more-na-praia";
/* O Vibe usa as imagens que já estão no repositório para a LP dele. */
const VIBE = "/images/vibe-cumbuco";

/*
 * Os empreendimentos da LP: os da Praia do Futuro primeiro (linha de cima no
 * desktop), depois os do Cumbuco. O Vista Costeira, que estava na página
 * original, saiu a pedido em 2026-12-06. Os valores de sinal do Hype e de
 * sinal/parcelas do Vista Coqueiral estavam marcados como TODO no projeto de
 * origem ("informar o valor real") — conferir antes de anunciar.
 */
export const PRODUCTS: Product[] = [
  {
    id: "hype",
    name: "Hype",
    sectionBg: "#1d2e37",
    textColor: "#f4efd6",
    logo: { src: `${IMG}/logo-hype-negativo.svg`, alt: "Viver Hype Condomínio Clube", variant: "wide" },
    region: "Praia do Futuro",
    address: "Av. Pintor Antônio Bandeira, 4770",
    image: { src: `${IMG}/hype-fachada.webp`, alt: "Hype — fachada do empreendimento" },
    hoverImage: { src: `${IMG}/hype-piscina.webp`, alt: "Hype — piscina" },
    rooms: { strong: "2 quartos", text: "com opções de jardim privativo" },
    sinal: "R$999*",
    parcelas: "46x*",
    ctaHref: "https://cloud.victacomunica.com.br/hype",
  },
  {
    id: "atlantico",
    name: "Atlântico",
    sectionBg: "#7c81c6",
    textColor: "#ffffff",
    logo: { src: `${IMG}/logo-atlantico-branco.png`, alt: "Atlântico Condomínio Clube" },
    region: "Praia do Futuro",
    address: "Av. Dr. Aldy Mentor, 2210",
    image: { src: `${IMG}/atlantico-fachada.webp`, alt: "Atlântico — fachada do empreendimento" },
    hoverImage: { src: `${IMG}/atlantico-piscina.webp`, alt: "Atlântico — piscina" },
    rooms: { strong: "2 quartos", text: "com suíte e varanda" },
    sinal: "R$999*",
    parcelas: "46x*",
    ctaHref: "https://cloud.victacomunica.com.br/vista-atlantico",
  },
  {
    id: "vista-coqueiral",
    name: "Vista Coqueiral",
    sectionBg: "#2c6045",
    textColor: "#f7e6c4",
    logo: { src: `${IMG}/logo-coqueiral-negativo.png`, alt: "Vista Coqueiral", variant: "coqueiral" },
    region: "Cumbuco",
    address: "R. do Coqueiral, 257",
    image: { src: `${IMG}/coqueiral-fachada.webp`, alt: "Vista Coqueiral — fachada do empreendimento" },
    hoverImage: { src: `${IMG}/coqueiral-piscina.webp`, alt: "Vista Coqueiral — piscina" },
    rooms: { strong: "2 quartos", text: "com suíte e varanda" },
    sinal: "R$999*",
    parcelas: "36x*",
    ctaHref: "https://cloud.victacomunica.com.br/vista-coqueiral",
  },
  /*
   * Box do Vibe Cumbuco, pelo briefing "Box Vibe Cumbuco" (VCT-0061-26). A
   * "perspectiva piscina com mar ao fundo" é o render do rooftop (oficial
   * LOUNGE-R01): é o único com piscina e mar — o da piscina do térreo
   * (`piscina.webp`) não mostra o mar. No hover entra a fachada. Cores da
   * cartela do KV (petróleo e areia). O endereço não está no briefing; é o da
   * LP do Vibe (MapSection), para o card ter a mesma estrutura dos outros.
   */
  {
    id: "vibe-cumbuco",
    name: "Vibe Cumbuco",
    sectionBg: "#0f4446",
    textColor: "#efe3cc",
    logo: { src: `${VIBE}/logo-vibe-areia.svg`, alt: "Vibe Cumbuco" },
    region: "Cumbuco",
    address: "Av. dos Coqueiros, 4170",
    image: { src: `${VIBE}/rooftop.webp`, alt: "Vibe Cumbuco — rooftop com piscina e vista para o mar" },
    hoverImage: { src: `${VIBE}/fachada.webp`, alt: "Vibe Cumbuco — fachada do empreendimento" },
    rooms: { strong: "2 quartos", text: "com suíte" },
    sinal: "R$999*",
    parcelas: "72x*",
    ctaHref: "/vibe-cumbuco",
    ctaLabel: "CONHECER O VIBE",
  },
];
