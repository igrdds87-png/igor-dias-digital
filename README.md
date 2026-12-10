# IGOR DIAS DIGITAL

Site institucional, portfólio interativo e presença comercial da marca **IGOR DIAS DIGITAL** (*Software. Automação. Experiências digitais.*).

## Stack

- **Next.js 16** (App Router + TypeScript)
- **React 19**
- **Tailwind CSS 4**
- **GSAP + ScrollTrigger** (com suporte a `prefers-reduced-motion`)
- **Lucide React**

## Estrutura do Projeto

- `app/` — Rotas, layout global, SEO (`sitemap.ts`, `robots.ts`), `icon.svg`, `not-found.tsx` e `error.tsx`.
- `components/` — Navegação (`Navbar`), rodapé (`Footer`), abertura (`OpeningReveal`), cursor editorial (`EditorialCursor`).
- `sections/` — Seções da Home (`Hero`, `Projects`, `Services`, `Process`, `About`, `Contact`).
- `projects/` — Página detalhada de cada projeto (`/projetos/[slug]`).
- `demos/` — Demonstrações interativas independentes (Meridian, CEJUSC Empresarial, Paes Serviços, Lidimoda).
- `animations/` — Registro centralizado do GSAP/ScrollTrigger e detecção de `prefers-reduced-motion`.
- `data/` — Conteúdo centralizado de projetos, serviços e processo.
- `config/site.ts` — Configuração central da marca, SEO e canais de contato.

## Configuração de Contato (Opcional)

Nenhum e-mail ou telefone foi inventado. Para ativar o envio direto do formulário ou o atalho do WhatsApp, configure as variáveis de ambiente na Vercel (ou diretamente em `config/site.ts`):

- `NEXT_PUBLIC_SITE_URL` — URL de produção (ex.: `https://igor-dias-digital.vercel.app`)
- `NEXT_PUBLIC_CONTACT_EMAIL` — E-mail comercial (ex.: `contato@seudominio.com.br`)
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — WhatsApp apenas com dígitos internacionais (ex.: `5511999999999`)
- `NEXT_PUBLIC_CONTACT_ENDPOINT` — Endpoint POST JSON opcional para envio automático do formulário

## Execução Local

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run lint
npm run build
npm run start
```
