# IGOR DIAS DIGITAL

Site institucional, portfólio interativo e presença comercial da marca **IGOR DIAS DIGITAL** (*Software. Automação. Experiências digitais.*).

## Stack

- **Next.js 16** (App Router + TypeScript)
- **React 19**
- **Tailwind CSS 4**
- **Lucide React**
- **Supabase** (banco de dados para o painel administrativo `/admin`)

## Estrutura do Projeto

- `app/` — Rotas públicas (`page.tsx`, `projetos/[slug]/page.tsx`), painel administrativo (`admin/`), rotas de API (`api/admin/`), layout global, imagens de compartilhamento (`opengraph-image.jpg`, `twitter-image.jpg`), SEO (`sitemap.ts`, `robots.ts`), `icon.svg`, `not-found.tsx` e `error.tsx`.
- `components/` — Interface e seções (`SideNav`, `Header`, `Hero`, `GreetingIntro`, `OriginStory`, `ProjectExplorer`, `ProjectGenericCase`, `Services`, `Process`, `Contact`, `Footer`, `EmailLink`, `SocialIcons`, `Reveal` e demonstrações de projetos).
- `projects/` — Visualização detalhada de cada projeto (`ProjectDetailView.tsx`).
- `data/` — Conteúdo centralizado de `projects.ts`, `services.ts` e `process.ts`.
- `config/site.ts` — Configuração central da marca, SEO, retrato e canais de contato.
- `lib/` — Utilitários exclusivos de servidor para autenticação do painel (`admin-auth.ts`) e cliente Supabase (`supabase-admin.ts`).
- `supabase/` — Scripts SQL das tabelas usadas no painel administrativo.

## Variáveis de Ambiente

Copie `.env.example` para `.env.local` (nunca versione `.env.local`) e configure as variáveis conforme necessário:

### Públicas (cliente/SEO)
- `NEXT_PUBLIC_SITE_URL` — URL pública do site
- `NEXT_PUBLIC_CONTACT_EMAIL` — E-mail comercial exibido nos links de contato
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — WhatsApp internacional apenas com dígitos
- `NEXT_PUBLIC_INSTAGRAM_URL` — URL completa do perfil no Instagram
- `NEXT_PUBLIC_CONTACT_ENDPOINT` — Endpoint POST JSON opcional para formulário

### Privadas (exclusivas do servidor — nunca usar `NEXT_PUBLIC_`)
- `ADMIN_PASSWORD` — Senha de acesso ao painel `/admin`
- `ADMIN_SESSION_SECRET` — Segredo independente usado para assinar o cookie de sessão do `/admin`
- `ADMIN_PIX_KEY` — Chave Pix opcional incluída na mensagem de cobrança
- `SUPABASE_URL` — URL do projeto Supabase
- `SUPABASE_SERVICE_ROLE_KEY` — Chave `service_role` do Supabase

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
