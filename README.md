# Landing page: Salgados da Tia Lia

Feita a partir do LP-TEMPLATE. Os dados da marca ficam em **`src/config/`** e as imagens em **`public/`**.

**Stack:** React 19 · Vite · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide React.
Não há backend nem banco de dados. A aplicação é estática e servida por um servidor Node mínimo, sem dependências (`server.mjs`).

---

## 1. Executar localmente

Requisito: Node.js 20 ou superior.

```bash
npm install
npm run dev        # desenvolvimento em http://localhost:5173
npm run build      # checagem de tipos + build de produção em dist/
npm start          # serve dist/ em http://localhost:3000 (porta definida por PORT)
npm run preview    # alternativa: preview do Vite
```

## 2. Estrutura

```
src/
  config/
    site.ts        ← DADOS DO CLIENTE: nome, contatos, SEO, cores, modo demo, seções
    content.ts     ← TEXTOS: hero, sobre, serviços, frase de impacto, diferenciais, CTA, rodapé
    types.ts       ← tipos do template
  components/
    layout/        Header, Footer, FloatingWhatsApp
    sections/      Hero, MarqueeBand, About, Services, Statement, Differentials, CallToAction, Contact
    ui/            Logo, Icon, Reveal, Ornaments, Effects (faixa rolante), WhatsAppButton/Provider, DemoModal
  lib/             whatsapp.ts (link wa.me), flags.ts (modo demo/variáveis), nav.ts
  styles/index.css tema Tailwind (cores via variáveis CSS geradas a partir de site.ts)
public/
  images/          imagens da página
  favicon.*, apple-touch-icon.png, icon-512.png, og-image.jpg, site.webmanifest
server.mjs         servidor estático de produção (Railway)
railway.json       comandos de build/start do Railway
```

## 3. Antes de publicar

1. Confirmar com a cliente: produtos e sabores, endereço ou região de entrega, horário e CNPJ.
2. Trocar as fotos por originais em alta (as atuais foram recortadas de prints do Instagram).
3. Definir a URL final (`VITE_SITE_URL` ou `seo.siteUrl`).
4. Desativar o modo demonstração e o `noindex` (seção 7).
5. Rodar `npm run build` e conferir com `npm start`.

## 4. Dados do cliente (`site.ts`)

| Campo | O que controla |
|---|---|
| `name`, `shortName`, `tagline`, `slogan` | Identificação da marca |
| `brand.emblem` | Imagem do emblema exibida no cabeçalho e no rodapé |
| `contact.whatsapp.number` | Número no formato internacional, apenas dígitos (`5511999999999`) |
| `contact.whatsapp.display` / `defaultMessage` | Número exibido e mensagem pré-preenchida |
| `contact.instagram`, `email` | Canais exibidos em Contato e no rodapé |
| `contact.address`, `openingHours`, `mapEmbedUrl`, `directionsUrl` | Opcionais. Enquanto forem `null`, ficam ocultos (no modo demo aparece "A confirmar") |
| `legal.technicalResponsible`, `legal.extraLines` | Responsável técnico, registros, CNPJ etc. Aparecem no rodapé |
| `seo.*` | Título, descrição, URL, imagem Open Graph, `noindex` |
| `theme.colors` | Paleta inteira do site (aplicada no build como variáveis CSS) |
| `sections` | Liga ou desliga seções (`about`, `services`, `statement`, `differentials`, `cta`, `contact`). Os links do menu acompanham |

### Paleta (`theme.colors`)

| Token | Uso | Classes Tailwind |
|---|---|---|
| `primary` | Cor escura principal: fundos escuros, títulos | `bg-primary`, `text-primary` |
| `primarySoft` | Variação mais clara da principal | `bg-primary-soft` |
| `accent` | Destaque: botões, ícones, detalhes sobre fundo escuro | `bg-accent`, `text-accent`, `btn-accent` |
| `accentDeep` | Destaque escuro: textos de destaque sobre fundo claro (garanta contraste AA) | `text-accent-deep` |
| `surface` | Fundo das seções claras | `bg-surface` |
| `muted` | Base do texto corrido (`text-ink` mistura `muted` + `primary`) | `text-ink` |

## 5. Textos e produtos (`content.ts`)

- Cada produto tem `id`, `title`, `description` e `image`. Com `flavors`, aparece no cartão grande; sem `flavors`, na grade menor.
- `kicker` é a palavra colorida antes do nome ("Mini").
- Sem `whatsappMessage`, o botão usa `services.whatsappMessageTemplate`, com as variáveis `{servico}` e `{empresa}`.
- Ícones dos diferenciais: `snowflake`, `cooking-pot`, `package-check`. Para adicionar outro, registre-o em `src/components/ui/Icon.tsx` e em `IconKey` (`types.ts`).

> ⚠️ Não inclua promessas de resultado, avaliações, número de clientes ou anos de experiência sem comprovação. Verifique as normas de publicidade do segmento do cliente (conselhos profissionais, CDC etc.).

## 6. Imagens

1. Exporte as fotos em **WebP**, com pelo menos 1200 px no lado maior.
2. Coloque os arquivos em `public/images/`.
3. Atualize caminhos e dimensões em `content.ts` (`hero.image`, `about.image`, `differentials.image`) e em `site.ts` (`brand.emblem`). Use `position` (ex.: `"50% 20%"`) para ajustar o enquadramento.
4. Proporções: hero e festas 1:1 (recorte redondo), cartões 5:4, grade menor 1:1, bandeja 4:5.
5. Peça ao cliente o logotipo em **vetor (SVG/PDF)** ou PNG em alta resolução, com fundo transparente.

Material de referência do cliente pode ficar em `referencias/` (pasta ignorada pelo git e não publicada).

## 7. Modo demonstração

Com o modo demonstração ativo (padrão):
- os botões de WhatsApp abrem um aviso, sem redirecionar, para que nenhuma mensagem real seja enviada durante a apresentação. O aviso tem um link discreto "Testar link real", que pode ser removido com `demo.allowRealLinkFromModal: false`;
- o rodapé exibe `demo.footerNotice` e o espaço reservado para os registros legais;
- campos ainda não confirmados aparecem como "A confirmar";
- aparece a nota `services.demoNote` abaixo dos serviços.

**Para desativar** (versão oficial), use uma das opções:
- em `src/config/site.ts`: `demo.enabled: false` e `seo.noindex: false`; ou
- por variáveis de ambiente, sem mexer no código: `VITE_DEMO_MODE=false` e `VITE_NOINDEX=false`.

Depois rode `npm run build` (ou faça um novo deploy).

## 8. SEO e indexação

- Título, descrição, Open Graph, Twitter Card, canonical, `theme-color` e robots são gerados no build a partir de `site.ts` (plugin `siteMeta` em `vite.config.ts`).
- Com `noindex` ativo, o site recebe `<meta name="robots" content="noindex, nofollow">` e um `robots.txt` com `Disallow: /`.
- Com `noindex` desativado, o build gera `robots.txt` liberado e `sitemap.xml`.
- `VITE_SITE_URL` define a URL usada no canonical e nas imagens do Open Graph. Em protótipos, defina a URL do Railway para que a pré-visualização ao compartilhar o link funcione.

## 9. Publicar no Railway

1. Envie o projeto para um repositório no GitHub.
2. No Railway: **New Project → Deploy from GitHub repo** e selecione o repositório.
3. O Railway detecta o Node e usa o `railway.json`:
   - build: `npm run build`
   - start: `npm start` (o `server.mjs` escuta na porta da variável `PORT`, fornecida pelo Railway)
4. Em **Variables**, se desejar, cadastre:
   ```
   VITE_DEMO_MODE=true
   VITE_NOINDEX=true
   VITE_SITE_URL=https://<seu-servico>.up.railway.app
   ```
   As variáveis `VITE_*` são lidas **durante o build**. Depois de alterá-las, faça um novo deploy.
5. Em **Settings → Networking**, gere um domínio público ou conecte um domínio próprio.

O `server.mjs` já aplica cache longo nos assets com hash, compressão gzip, cabeçalhos básicos de segurança e fallback para `index.html`.

## 10. Layout, fontes e efeitos

- Ordem das seções: array `SECTIONS` em `src/App.tsx`.
- Fontes: Kaushan Script (títulos) e Asap (textos), auto-hospedadas via Fontsource. Imports em `src/main.tsx`, variáveis em `src/styles/index.css`.
- Elementos da marca (coração, traço, risquinhos, anel duplo da logo) ficam em `src/components/ui/Ornaments.tsx`; a pincelada é a classe `.brush`.

## 11. Acessibilidade e desempenho

- HTML semântico (`header`, `main`, `section` com `aria-labelledby`, `nav`, `footer`, `dl`), link "Pular para o conteúdo" e foco visível.
- Animações respeitam `prefers-reduced-motion`.
- Menu mobile e aviso de demonstração fecham com Esc e bloqueiam a rolagem do fundo.
- Ao trocar a paleta, confira o contraste AA de `accentDeep` sobre `surface` e do texto sobre `primary`.
- Imagens com `loading="lazy"` abaixo da dobra e preload da imagem do hero.
