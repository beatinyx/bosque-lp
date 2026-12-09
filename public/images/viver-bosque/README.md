# Imagens da landing page — Victa Viver Bosque

Duas procedências convivem aqui, e a diferença importa:

1. **Renders oficiais de Messejana** (`SQUAD-VICTA ENGENHARIA-MESSEJANA-IMG-*`),
   além do logo, da fachada do hero e do grafismo da folha. São as imagens deste
   empreendimento e são as únicas que entram no carrossel de lazer.
2. **Extraídas do folder** (`FOLDER VIVER BOSQUE_3.pdf`), direto dos objetos de
   imagem do PDF. Servem para plantas, mapa e grafismos, mas **algumas
   perspectivas de lazer do folder são renders reaproveitados de outros produtos
   da Victa** — por isso ficaram fora da página quando os renders oficiais
   chegaram.

Tudo é convertido para webp aqui; os originais em resolução cheia ficam em
`assets-originais/viver-bosque/` na raiz do repositório — fora do git e fora do build. Nada de
arquivo bruto (JPG de 3 MB, PSD, MP4 de origem) em `public/`: o que está aqui é
servido ao navegador.

Enquanto um arquivo não existir, o site mostra um placeholder listrado com o
caminho esperado (ou, no caso do logo do produto, um lockup tipográfico).

> Se você adicionar uma imagem com o servidor de desenvolvimento já rodando e ela
> continuar aparecendo como placeholder, reinicie o `npm run dev` — o Vite às
> vezes mantém em cache a listagem de `public/`.

## Ainda pendente

| Arquivo                 | Onde aparece | O que é                                 |
| ----------------------- | ------------ | --------------------------------------- |
| `logo-viver-bosque.png` | —            | Versão positiva do logo (sem uso ainda) |

Só temos a versão negativa do logo (`logo-viver-bosque-branco.png`, traço em lima
claro sobre fundo transparente), que é a usada no hero. Se algum dia a marca
precisar aparecer sobre fundo claro, é esse arquivo que falta — `ProductLogo.tsx`
com `variant="dark"` cai num lockup tipográfico de reserva até ele existir.

Nota: **"Solar dos Diogos" faz parte do lockup do logo**, abaixo de "VIVER
BOSQUE". Não é sobra de outro produto.

## Em uso na página

**Dobra 1 — hero:** `logo-viver-bosque-branco.png` e `hero-monstera-poster.webp`,
que é o poster do vídeo de fundo (primeiro frame dele). O vídeo em si é
`/public/video/viver-bosque/hero-monstera.mp4`: folhas de monstera balançando ao vento, cena
escura e fechada, em 1280×720, 10 s em loop, **sem áudio** — o arquivo entregue
vinha com faixa AAC, removida na recodificação (`-an`), que também levou os
4,6 MB de origem para 964 KB (H.264, CRF 28, `+faststart`). Quem tem "reduzir
movimento" ligado no sistema vê o poster em vez do vídeo.

O enquadramento é centrado: a folha principal está no meio do quadro, e é ela que
precisa sobreviver ao corte do mobile, onde a dobra é muito mais alta que larga e
sobra só a coluna do meio.

A escolha conversa com a marca — a monstera é o mesmo desenho do grafismo que
aparece em marca d'água na dobra de localização e no fundo da dobra de lazer.
**Vale de olho:** a dobra 4 (condições) também tem folhagem em movimento ao
fundo (`folhas.mp4`), então a página passou a ter dois vídeos de folha.

Cada nova tomada entregue substitui o vídeo do hero (as versões anteriores ficam
no histórico do git). Os originais, fora do build, estão em
`assets-originais/viver-bosque/video/`: `hero-monstera-original.mp4` (o que está no ar) e as
três tomadas de piscina da fase anterior, em HEVC —
`hero-piscina-original-hevc.mp4` (cena de fora, primeira entrega),
`hero-piscina-imersao-original-hevc.mp4` (a que esteve no ar) e
`hero-piscina-imersao-2-original-hevc.mp4` (nadadora cruzando o quadro pelo
centro, testada e descartada).

O texto do hero fica direto sobre a cena, sem card nem mancha por baixo, e o véu
é leve. Com a cena escura isso deixou de custar contraste: medido sobre o vídeo
já com os dois véus, atrás da tagline a mediana é 12,6:1 e o percentil 95 é
6,7:1; atrás do h1, 16:1 e 8,7:1. Só respingos de luz isolados nas folhas descem
abaixo de 4,5:1, e aí a sombra do texto cobre. **No vídeo de piscina anterior
nenhum texto da dobra alcançava 4,5:1** — era uma troca assumida, e deixou de ser
necessária.

**Dobra 2 — localização:** `fachada-vertical.webp` na coluna da esquerda (abre em
lightbox) e `grafismo-folha.webp` (folha de monstera como marca d'água, no canto
superior esquerdo). Abaixo das duas colunas vem `mapa-messejana.webp`, o mapa
ilustrado do folder, que também abre em lightbox.

O mapa era um embed do Google Maps; virou ilustração quando o arquivo com as
camadas do folder desligadas foi entregue. A versão em uso é a **limpa**: só a
ilustração, as vias com nome e o pin do empreendimento — sem os 25 pontos
numerados que o folder impresso traz. Quem conta o entorno é a lista de tempos de
carro (`NEARBY` em `src/components/site/LocationSection.tsx`), acima do mapa. O
acesso ao mapa navegável ficou com o link "Ver no Google Maps" sob o endereço.

`mapa-messejana.webp` veio de um PNG de 4,6 MB e 2100×1342; aqui está em 2400 de
largura, webp q82 (o upscale é do próprio conversor — a ilustração é vetorial na
origem e aguenta). O original ficou em `assets-originais/viver-bosque/mapa-messejana-layers.png`.

Em `assets-originais/viver-bosque/mapa-messejana-numerado-layers.png` está a entrega anterior:
mesma ilustração **com** os 25 pontos numerados. Se algum dia ela voltar para a
página, os números precisam de uma legenda junto — sozinhos não dizem nada.

`fachada-vertical.webp` veio de um JPG de 2,9 MB e 1800×2000; aqui está em 1200
de largura, webp q82. O original ficou em `assets-originais/viver-bosque/images/`.

**Dobra 3 — lazer:** `fundo-bosque.png` cobre a seção inteira (folha de monstera
e mancha orgânica sobre o verde da marca). O carrossel usa só renders oficiais de
Messejana (a ordem segue o array `GALLERY` em
`src/components/site/LeisureSection.tsx`):

`aerea-lazer` · `piscina` · `churrasqueira` · `salao-de-festas` · `academia` ·
`espaco-fitness` · `quadra` · `playground` · `pet-place` · `redario` · `luau` ·
`espaco-jogos` · `vista-varanda`

**Rodada de renders de dez/2026** (R02–R05, originais em
`assets-originais/viver-bosque/renders-dez-2026/`): `piscina`, `quadra`,
`playground`, `pet-place`, `redario` e `espaco-jogos` foram regravados por cima
com a versão nova (a anterior fica no histórico do git), e entraram
`aerea-lazer`, `espaco-fitness` (fitness ao ar livre — a academia coberta
continua no projeto, aparece na aérea) e `vista-varanda`.
`churrasqueira`, `salao-de-festas`, `academia` e `luau` não tiveram revisão
nessa rodada e seguem com o render anterior. Todos em webp q82, 1400 de largura.

Depois, a pedido do cliente, saíram do carrossel o render de yoga e pista de
cooper (`yoga-cooper`) e o do bicicletário (vertical, `BIKE-R03`). O
bicicletário aparece ao fundo do render do espaço de jogos, que passou a ter a
legenda "Espaço de jogos + bicicletário". Originais em
`assets-originais/viver-bosque/` (`yoga-cooper.jpg`) e em `renders-dez-2026/`.

**Dobra 4 — condições:** `sala-de-estar.webp` no card, e `folhas-poster.webp`
como poster do vídeo de fundo. O vídeo em si é `/public/video/viver-bosque/folhas.mp4`:
folhagem em 1600×900, 6 s em loop, sem áudio, recodificado de 8,4 MB para 1,3 MB
(H.264, CRF 30, `+faststart`). Quem tem "reduzir movimento" ligado no sistema vê
o poster em vez do vídeo.

## Só em `assets-originais/viver-bosque/`

Em dez/2026 saiu de `public/` tudo o que não aparecia na página — aqui fica só
o que é servido. Os webp removidos continuam no histórico do git, e os
originais em resolução cheia estão fora do build, prontos para virar webp de
novo se algum dia entrarem na página:

- `renders-dez-2026/…DRONE-R04.jpg` — foto aérea de drone do bairro com as duas
  torres inseridas. É imagem de localização, não de lazer — candidata à dobra 2.
- `mapa-ilustrado.png` — versão do mapa extraída do folder: mesma ilustração,
  porém com o pin sem a marca, os 25 pontos numerados e a caixa de legenda
  impressa no canto inferior esquerdo. Foi substituída na dobra 2 por
  `mapa-messejana.webp`. **É a única fonte dos 25 nomes da legenda**, como
  saíram no material impresso — não apague.
- `portaria.png` — render oficial da portaria. **Atenção:** a parede ainda traz
  um placeholder escrito "LOGO" em vez da marca do empreendimento. Não usar antes
  de o render ser fechado.
- `jardim-privativo.png` — jardim privativo do apartamento, vindo do folder.
  Saiu da dobra 4 quando ela passou a usar a sala de estar.
- `corte-perspectivado.png`, `quarto-casal.png` — do folder.
- `planta-tipo-a.png` (38,52 m²), `planta-tipo-b.png` (40,90 m²) — plantas com
  fundo transparente, para uma eventual dobra de tipologia. O folder tem também
  uma PLANTA TIPO D que não foi trazida.
- `fachada-grafismo.png` — a composição de capa do folder (fachada ao anoitecer
  recortada sobre a mancha verde e a folha).
- `brinquedoteca.png`, `coworking.png`, `solarium.png` — aparecem na lista de
  itens do memorial, mas **não há render oficial de Messejana** para eles: essas
  imagens do folder são de outros produtos da Victa.

## Institucional Victa

- `logo-victa-verde-escuro.svg` — assinatura na dobra 5
- `logo-victa-verde-claro.png` — assinatura no rodapé
- `victa-big-numbers.png` — big numbers da dobra 5
- `humanizacao-victa.png` — humanização da dobra 5
