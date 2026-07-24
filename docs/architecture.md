```md
# Arquitetura — Zelvia Controle de Pragas

## 1. Objetivo

Este documento descreve a organização técnica da landing page demonstrativa da Zelvia.

A aplicação utiliza Next.js com App Router e prioriza:

- renderização estática;
- separação entre conteúdo e apresentação;
- responsividade;
- acessibilidade;
- SEO;
- segurança;
- facilidade de personalização;
- publicação contínua.

## 2. Stack

- Next.js 16;
- React 19;
- TypeScript;
- App Router;
- Tailwind CSS;
- CSS global;
- Vitest;
- React Testing Library;
- GitHub Actions;
- Vercel.

## 3. Organização

### `src/app`

Responsável por:

- rotas;
- layout global;
- metadados;
- arquivos especiais do Next.js;
- sitemap;
- robots;
- manifest;
- imagens sociais;
- política de privacidade.

### `src/components/layout`

Componentes estruturais:

- Header;
- Footer.

### `src/components/sections`

Seções da landing:

- Hero;
- PestScope;
- TrustBar;
- Diagnosis;
- Services;
- Process;
- Environments;
- SafetyGuidance;
- QuoteRequest;
- Faq;
- FinalCta.

### `src/components/ui`

Elementos reutilizáveis:

- Badge;
- Button;
- Container;
- FloatingWhatsapp;
- InspectionVisual;
- Logo;
- OperationalIcon;
- PestIcon;
- QuoteForm;
- SectionHeader.

### `src/components/seo`

Responsável por dados estruturados e recursos relacionados a SEO.

### `src/config`

Configuração central da marca:

- nome;
- descrição;
- URL;
- contato;
- localização;
- horários;
- navegação;
- aviso legal.

### `src/data`

Conteúdo estruturado da landing:

- sinais;
- serviços;
- processo;
- ambientes;
- orientações;
- FAQ.

### `src/utils`

Regras independentes da interface:

- montagem da mensagem;
- geração da URL do WhatsApp;
- utilitários de classes.

## 4. Fluxo da solicitação

1. O visitante preenche o formulário.
2. O navegador cria um objeto `FormData`.
3. Os campos são normalizados.
4. `buildQuoteMessage` cria a mensagem.
5. `buildWhatsappUrl` cria a URL.
6. O navegador abre o WhatsApp.
7. O visitante revisa e envia a mensagem.

Não existe armazenamento em banco de dados nesta versão.

## 5. Renderização

A maior parte da aplicação é composta por Server Components.

O formulário utiliza Client Component porque depende de:

- eventos;
- `FormData`;
- `window.open`.

## 6. SEO

A configuração inclui:

- metadata global;
- metadata específica da política;
- sitemap;
- robots;
- canonical;
- manifest;
- Open Graph;
- Twitter Card;
- JSON-LD.

Não foi utilizado schema de empresa local porque a Zelvia é uma marca fictícia.

## 7. Segurança

Os headers são aplicados em `next.config.ts`.

Principais controles:

- CSP;
- bloqueio de iframe;
- prevenção de MIME sniffing;
- política de referência;
- política de permissões;
- HSTS em produção;
- remoção de identificação do framework.

## 8. Testes

### Regras

- mensagem;
- URL;
- normalização.

### Conteúdo

- coleções presentes;
- duplicidade;
- numeração.

### Interface

- renderização;
- preenchimento;
- envio do formulário.

## 9. Pipeline

O GitHub Actions executa:

1. `npm ci`;
2. testes;
3. lint;
4. typecheck;
5. auditoria;
6. build.

## 10. Personalização para clientes

Antes da entrega para uma empresa real, atualizar:

- `src/config/site.ts`;
- variáveis de ambiente;
- textos de atendimento;
- serviços;
- regiões;
- horários;
- política de privacidade;
- telefone;
- e-mail;
- domínio;
- imagens sociais;
- dados estruturados aplicáveis.