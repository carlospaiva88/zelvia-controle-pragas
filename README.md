# Zelvia Controle de Pragas

Landing page estratégica e demonstrativa desenvolvida pela Estilo Digital para apresentar uma solução digital premium voltada a empresas de controle de pragas.

A Zelvia é uma marca fictícia. O projeto funciona como demonstração comercial, técnica e visual de uma landing page preparada para atendimento residencial, empresarial e condominial.

## Visão geral

A landing page foi projetada para conduzir o visitante por uma jornada completa:

1. identificação imediata do segmento;
2. reconhecimento dos sinais e problemas;
3. apresentação dos serviços;
4. explicação do processo de atendimento;
5. diferenciação entre ambientes residenciais e empresariais;
6. orientações de preparação e cuidados;
7. solicitação estruturada pelo WhatsApp;
8. esclarecimento de dúvidas frequentes;
9. chamada final para conversão.

## Posicionamento

**Proteção técnica para cada ambiente.**

A comunicação da Zelvia combina:

- avaliação do ambiente;
- identificação de sinais;
- controle de pragas;
- prevenção;
- orientação;
- atendimento residencial;
- atendimento empresarial;
- continuidade operacional.

## Tecnologias

- Next.js 16;
- React 19;
- TypeScript;
- App Router;
- Tailwind CSS;
- CSS global orientado por componentes;
- Vitest;
- React Testing Library;
- GitHub Actions;
- Vercel.

## Principais recursos

- layout premium e responsivo;
- identidade própria para controle de pragas;
- iconografia de pragas;
- ilustração de inspeção ambiental;
- serviços residenciais e empresariais;
- formulário integrado ao WhatsApp;
- FAQ acessível com `details` e `summary`;
- política de privacidade demonstrativa;
- metadados completos;
- Open Graph;
- Twitter Card;
- sitemap;
- robots;
- manifest;
- ícones dinâmicos;
- dados estruturados;
- headers de segurança;
- pipeline de integração contínua.

## Estrutura principal

```text
src/
├── app/
│   ├── politica-de-privacidade/
│   ├── globals.css
│   ├── layout.tsx
│   ├── manifest.ts
│   ├── opengraph-image.tsx
│   ├── page.tsx
│   ├── robots.ts
│   ├── sitemap.ts
│   └── twitter-image.tsx
├── components/
│   ├── layout/
│   ├── sections/
│   ├── seo/
│   └── ui/
├── config/
├── data/
├── types/
└── utils/

Mais detalhes estão disponíveis em docs/architecture.md.

Requisitos locais
Node.js 22;
npm;
Git.

A versão recomendada do Node está registrada em:

.nvmrc

Com NVM:

nvm use
Instalação
git clone git@github-goyaz:carlospaiva88/zelvia-controle-pragas.git

cd zelvia-controle-pragas

npm ci
Variáveis de ambiente

Crie o arquivo local:

cp .env.example .env.local

Variáveis utilizadas:

NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_WHATSAPP_NUMBER=5562999999999
NEXT_PUBLIC_SITE_URL

Define a URL canônica utilizada em:

metadados;
Open Graph;
sitemap;
robots;
dados estruturados.
NEXT_PUBLIC_WHATSAPP_NUMBER

Número que receberá as solicitações.

Utilize somente dígitos:

55 + DDD + número

Exemplo fictício:

5562999999999
Desenvolvimento
npm run dev

Aplicação local:

http://localhost:3000
Scripts
Desenvolvimento
npm run dev
Testes
npm run test
Testes em modo de observação
npm run test:watch
Lint
npm run lint
TypeScript
npm run typecheck
Build de produção
npm run build
Auditoria
npm run audit:ci
Esteira local
npm run check
Validação completa de release
npm run release:check

O comando de release executa:

testes;
lint;
verificação de tipos;
build;
auditoria de dependências.
Testes automatizados

A suíte atual valida:

integridade das coleções da landing;
perguntas duplicadas;
numeração dos serviços;
preparação da mensagem;
normalização dos dados;
URL do WhatsApp;
renderização do formulário;
preenchimento e envio da solicitação.
Integração contínua

O workflow está localizado em:

.github/workflows/ci.yml

A CI executa:

instalação reproduzível com npm ci;
testes;
lint;
verificação de tipos;
auditoria;
build de produção.
SEO

O projeto possui:

title e description;
canonical;
Open Graph;
Twitter Card;
sitemap;
robots;
manifest;
JSON-LD de WebSite, WebPage e FAQPage;
imagens sociais dinâmicas.
Segurança

Foram configurados:

Content Security Policy;
HSTS em produção;
X-Content-Type-Options;
X-Frame-Options;
Referrer-Policy;
Permissions-Policy;
Cross-Origin-Opener-Policy;
remoção do header X-Powered-By.
Privacidade

O formulário não envia dados para banco de dados.

As informações são processadas no navegador e inseridas na mensagem que o visitante poderá revisar e enviar pelo WhatsApp.

A política demonstrativa está disponível em:

/politica-de-privacidade

Antes da implantação para uma empresa real, os textos legais, contatos, regiões, horários e práticas de tratamento de dados devem ser revisados.

Publicação

Consulte:

docs/deployment.md;
docs/publication-checklist.md.
Aviso

A Zelvia Controle de Pragas é uma marca fictícia criada pela Estilo Digital.

Nomes, contatos, horários, serviços, regiões e demais informações empresariais devem ser adaptados antes da utilização por um cliente real.


---
