# Human Things — Glaze

## Em 30 segundos

**O que é:** App para freelance makeup artists de casamento gerenciarem o ciclo completo de cada cliente — do primeiro contato ao dia do evento — em um único lugar.

**Pra quem:** Freelance makeup artists (MUAs) de casamentos e eventos nos EUA, com 3-15 clientes/mês, ativas no Instagram (#bridalmua).

**Dor que resolve:** MUAs gerenciam cada noiva usando 5+ apps diferentes — WhatsApp para notas de pele, papel para produtos, PDF manual para contrato, email avulso para intake form, nenhum lugar centralizado para a foto de referência do look. No dia do casamento, precisam buscar informações em múltiplos lugares ao mesmo tempo. Glaze coloca tudo em um único client card.

**Por que essa e não as outras 4:** Maior diferenciação (90/100) — não existe nenhuma ferramenta no mercado com a combinação de skin notes + look board + trial→event linkage + day-of dashboard. Categoria nova dentro de um mercado validado (Dubsado, HoneyBook). Sem competidor direto. Comunidade apaixonada e concentrada (#bridalmua, grupos de Facebook MUA) facilita distribuição com custo zero.

**Score do Validator:** 83/100

**Classificação:** E (Exciting — inovação de nicho real, não "mais do mesmo")

---

## Rodar em Dev (0 setup)

O projeto funciona imediatamente em modo dev com dados fake, auth mockada e pagamentos simulados. Nenhuma conta externa é necessária.

1. `npm install`
2. `cp .env.example .env.local` (os valores padrão já funcionam em dev)
3. `npm run dev`
4. Abra http://localhost:3000

**Login em demo mode:**
- Clique em "Continue as Sophia Rivera (Demo)" na tela de sign-in
- Ou acesse `/dashboard` diretamente — a auth mock permite acesso automático

**O que está mockado em dev:**
- **Auth:** Login automático com usuária demo "Sophia Rivera". Nenhum Clerk necessário.
- **Banco:** Dados in-memory com 16+ clientes demo em todos os estados do pipeline. Reset ao reiniciar o servidor (dados não persistem entre restarts — isso é intencional em dev).
- **Pagamentos:** Checkout mock que sempre retorna sucesso. Nenhum Stripe necessário.
- **Email:** Console.log no terminal (veja o subject + conteúdo do email). Nenhum Resend necessário.
- **Storage:** URLs de placeholder para fotos. Nenhum Supabase Storage necessário.

**Dados demo incluídos:**
- 16 clientes em todos os status (contacted → completed)
- Bookings para hoje (Brianna Washington - 10:00, Camille Dupont - 14:00) — visíveis no Day-of Dashboard
- Produtos, fotos de referência, contratos assinados
- Serviços configurados (Bridal Glam, Trial, Bridesmaid, etc.)

---

## Mudar para Produção

Quando decidir que a ideia vale a pena e quiser conectar serviços reais:

### Passo a passo

1. Mude `NEXT_PUBLIC_MOCK_SERVICES=false` no `.env.local`
2. Crie as contas e preencha as chaves conforme a tabela abaixo
3. Rode as migrations no banco de produção (schema derivado dos tipos em `src/types/index.ts`)
4. Teste o fluxo completo com serviços reais

### Contas e chaves necessárias

| Serviço | O que criar | Variáveis de ambiente | Onde encontrar |
|---|---|---|---|
| **Clerk** | Criar app, configurar OAuth (Google + Email) | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` | dashboard.clerk.com |
| **Supabase** | Criar projeto, rodar migrations SQL, criar bucket `look-photos` (Storage) | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | supabase.com |
| **Stripe** | Criar produto "Glaze Pro" ($19/mês), configurar webhook | `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET` | dashboard.stripe.com |
| **Resend** | Criar conta, verificar domínio de envio | `RESEND_API_KEY` | resend.com |

### Tabela de ambientes (Dev → Prod)

| Variável | Valor em Dev | Valor em Prod | Observação |
|---|---|---|---|
| `NEXT_PUBLIC_MOCK_SERVICES` | `true` | `false` | Controla todos os providers |
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` | `https://getglaze.app` | URL base do app |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | (não necessário) | `pk_live_...` | Clerk dashboard |
| `CLERK_SECRET_KEY` | (não necessário) | `sk_live_...` | Clerk dashboard |
| `NEXT_PUBLIC_SUPABASE_URL` | (não necessário) | `https://xxx.supabase.co` | Supabase settings |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | (não necessário) | `eyJ...` | Supabase settings |
| `SUPABASE_SERVICE_ROLE_KEY` | (não necessário) | `eyJ...` | Supabase settings |
| `STRIPE_SECRET_KEY` | (não necessário) | `sk_live_...` | Stripe dashboard |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | (não necessário) | `pk_live_...` | Stripe dashboard |
| `STRIPE_WEBHOOK_SECRET` | (não necessário) | `whsec_...` | Stripe webhooks |
| `RESEND_API_KEY` | (não necessário) | `re_...` | Resend dashboard |

### Supabase — criar tabelas

Gere o SQL de criação de tabelas a partir dos tipos TypeScript em `src/types/index.ts`. As entidades principais são: `users`, `services`, `clients`, `bookings`, `contracts`, `products`, `look_photos`, `reminders`, `intake_form_configs`.

### Stripe — configurar webhook

Apontar webhook para `https://getglaze.app/api/payments/webhook`.
Eventos necessários: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`.

---

## Deploy

- [ ] Fork/clone o repositório para sua conta
- [ ] Conectar ao Vercel: `npx vercel --prod` ou via GitHub integration
- [ ] Configurar todas as variáveis de ambiente no Vercel dashboard
- [ ] Rodar migrations no Supabase (SQL script gerado dos tipos)
- [ ] Configurar webhook do Stripe com URL de produção
- [ ] Configurar domínio customizado no Vercel + DNS no Cloudflare
- [ ] Testar o fluxo completo: signup → add service → share link → bride books → intake form → trial → contract → event → day-of dashboard

---

## Custo Mensal Estimado em Produção

| Serviço | Free tier | Limite do free | Custo após free | Observação |
|---|---|---|---|---|
| Vercel | Sim | 100GB bandwidth, 100k builds | $20/mês Pro | Free suficiente até ~10k visitas/mês |
| Supabase | Sim | 500MB DB, 1GB Storage, 50k MAUs | $25/mês Pro | Free suficiente para MVP (50k MAUs é generoso) |
| Clerk | Sim | 10k MAUs | $0.02/MAU após | Sem custo até escalar |
| Stripe | N/A | N/A | 2.9% + $0.30/tx | Só paga quando a MUA recebe depósito |
| Resend | Sim | 3k emails/mês | $20/mês (50k emails) | Free suficiente para ~200 bookings/mês |

**Cenários:**
- **0-50 usuárias (MUAs):** ~$0/mês — tudo no free tier
- **50-500 usuárias:** ~$45/mês (Vercel + Supabase Pro) — coberto com ~3 assinantes Pro pagando $19/mês
- **500-2.000 usuárias:** ~$100-150/mês (Vercel Pro + Supabase Pro + Clerk) — sustentável com ~8 assinantes

**Break-even estimado:** Com pricing de $19/mês Pro, precisa de apenas **3 assinantes pagos** para cobrir os custos de infra básica. Com 10 assinantes ($190/mês), o projeto é lucrativo mesmo pagando todas as ferramentas.

---

## Review Necessário

- [ ] Verificar copy em todas as telas (tom consistente, zero typos)
- [ ] Testar dark mode em todas as páginas
- [ ] Testar responsividade mobile em todas as páginas (viewport 375px mínimo)
- [ ] Revisar copy da landing page — especialmente hero headline e testimonials (atualmente são mockados)
- [ ] Confirmar pricing final ($19/mês) — considerar pricing regional (BRL se lançar também no Brasil)
- [ ] Substituir testimonials mockados por depoimentos reais das primeiras usuárias
- [ ] Testar fluxo completo: signup → onboarding → add service → share link → booking → intake form → trial → contract → day-of dashboard

## Decisões Pendentes

- [ ] **Logo real:** Usar o prompt de geração no branding.md com Midjourney/DALL-E/Ideogram
- [ ] **OG image real:** Substituir o placeholder SVG por imagem profissional (screenshot do app)
- [ ] **Domínio:** Confirmar getglaze.app ou alternativa
- [ ] **Modelo de pricing:** Freemium (Free 3 clientes / Pro $19/mês) está definido — confirmar se trial de 14 dias faz sentido antes do Free tier
- [ ] **Terms of Service / Privacy Policy:** Criar documentos legais reais antes de lançar com Stripe ativo
- [ ] **SMS reminders:** Avaliar Twilio para D-1 SMS além do email (v2)
- [ ] **SEO:** Adicionar sitemap.xml e robots.txt para indexação

---

## Como Lançar

### Pitch
"The first app built specifically for bridal makeup artists — manage every client from trial to wedding day, without juggling 5 apps."

### Draft — Product Hunt
**Tagline:** The first app for bridal MUAs — skin notes, look boards, contracts, day-of dashboard

**Descrição:**
Every freelance bridal makeup artist manages clients across 5+ tools: WhatsApp for notes, paper for products, a PDF for contracts, a separate email thread for intake forms. On the morning of a wedding, they're scrambling across apps to remember the bride's foundation shade and allergy list.

Glaze brings everything into one place: a client card with skin type, concerns, and allergies; a look board for reference photos and trial images; digital contract and Stripe deposit; automatic intake forms; and a day-of dashboard showing every client of the day with their skin notes and reference photo.

Unlike Dubsado or HoneyBook (which are built for wedding photographers and planners), Glaze is built specifically for makeup artists — with the fields that matter: skin type, skincare concerns, product shades, trial-to-day-of linkage.

**Maker Comment:**
"I kept seeing makeup artist friends manage their bridal clients with a combination of WhatsApp, Google Docs, PDF contracts they'd built themselves, and sticky notes. On the morning of a wedding, they'd be frantically searching through messages to find which foundation shade they'd used at trial. I built Glaze to give them one place where every bride lives — from the first DM to the last look on the wedding day."

### Draft — Reddit (r/MakeupAddiction / r/weddingmakeup)
**Título:** I built a free app for freelance bridal MUAs — skin notes, look boards, and day-of dashboard in one place

**Corpo:**
Hey everyone! I'm a developer who noticed that bridal makeup artists were managing clients across 5+ apps and asked a few MUAs about their workflow.

What I heard: WhatsApp for client notes, paper for products, emailed PDFs for contracts, Google Docs for intake forms — and on the morning of a wedding, scrambling to find the bride's foundation shade.

So I built Glaze: an app specifically for bridal MUAs with client cards (skin type, concerns, allergies, products used), look boards, digital contracts with Stripe deposits, automatic intake forms, and a day-of dashboard.

It's free to try (up to 3 clients). Would love feedback from actual MUAs on whether this is useful: [getglaze.app]

### Draft — Show HN (Hacker News)
**Título:** Show HN: Glaze – Client management built specifically for bridal makeup artists

**Corpo:**
Most CRM and booking tools for "wedding pros" are designed for photographers and event planners. Makeup artists get the same generic fields with none of the specifics they need: skin type, concerns, product shades, allergies, trial-to-event linkage, look reference photos.

Glaze is built around the MUA workflow: client card with skin notes → look board with reference/trial/day-of photos → digital contract + Stripe deposit → intake form → reminders → day-of dashboard showing every appointment with skin notes and look photo at a glance.

Stack: Next.js 15 (App Router) + TypeScript, Supabase (Postgres + Storage), Clerk, Stripe, Resend, deployed on Vercel. Works fully with mock data (no external accounts needed to run dev).

URL: getglaze.app

### Draft — Twitter/X Thread
1/ I spent a week talking to bridal makeup artists about their workflow. Here's what I found (and what I built to fix it) 🧵

2/ Every MUA manages each bride across 5+ apps: WhatsApp for notes, paper for products, emailed PDFs for contracts, Google Docs for the intake form. No single place where a bride "lives." On the wedding morning, they're searching through message threads for the foundation shade.

3/ The day-of dashboard is the part I'm most proud of: it shows every appointment of the day with the time, venue, skin type, concerns, allergies, and the trial reference photo. Everything needed in one glance, offline-friendly on mobile.

4/ Built Glaze for this: one client card per bride. Skin notes, look board, trial → event linkage, digital contract, Stripe deposit, intake form, day-of dashboard. Free up to 3 clients, $19/month for unlimited. → getglaze.app

5/ Looking for feedback from actual bridal MUAs. If you know any, send them this. If you're a MUA reading this, I'd love to hear if this would change your workflow. DMs open.

### Diretórios para Submeter
- [ ] BetaList (betalist.com)
- [ ] SaaSHub (saashub.com)
- [ ] AlternativeTo (alternativeto.net) — categoria "Wedding Planning Software"
- [ ] G2 (g2.com) — categoria "Salon Software"
- [ ] Indie Hackers (indiehackers.com)
- [ ] Grupos de Facebook: "Bridal Makeup Artists Network", "MUAH Community", "Makeup Artists Worldwide"
- [ ] Instagram: @bridalmua tag campaign
- [ ] The Knot Pro directory (vendor listing)

---

## Stack

- **Next.js 15** (App Router) + TypeScript
- **Tailwind CSS 4** + shadcn/ui
- **Framer Motion** (animações)
- **next-themes** (dark/light mode)
- **Clerk** (auth)
- **Supabase** (DB Postgres + Storage para fotos)
- **Stripe** (payments — depósito + link de saldo)
- **Resend** (email — intake form, contratos, lembretes, prep card)
- **Vercel** (deploy)
- **PostHog** (analytics — configurar após lançar)
