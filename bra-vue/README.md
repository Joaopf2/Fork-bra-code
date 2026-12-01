# BRA – Brasileirão Analyst (front-end Vue 3)

Tradução do front-end JSF/PrimeFaces (`bra-jsf`) para **Vue 3 + Vite + TypeScript**, com o mesmo design
(barra #01371A, dourado #D4AF37, cards brancos com borda de 12px) consumindo a `bra-api`.

## Executar

```bash
npm install
cp .env.example .env     # opcional
npm run dev              # http://localhost:5173
```

Com a `bra-api` rodando em `http://localhost:8081`, o Vite repassa `/api/*` para ela (proxy em `vite.config.ts`),
então **não é preciso configurar CORS em desenvolvimento**.

Outros comandos: `npm run type-check`, `npm run build`, `npm run preview`.

### Produção
A `bra-api` **não tem CORS configurado**. Escolha uma das opções:
1. Servir o front e a API sob a mesma origem (reverse proxy `/api` → API) e manter `VITE_API_BASE_URL=/api/v1`; ou
2. Apontar `VITE_API_BASE_URL` para a URL da API e liberar a origem do front na API (ex.: `.cors(Customizer.withDefaults())`
   no `SecurityConfig` + um `CorsConfigurationSource`).

## Estrutura (padrão `create-vue`)

```
src/
├─ assets/main.css          tema (portado de bra-primefaces-theme.css)
├─ components/
│  ├─ layout/AppHeader.vue  barra superior (Header.xhtml)
│  ├─ ui/                   BaseCard, BaseSelect, PasswordInput, FormMessages, ToastHost, ConfirmDialog, StatList, EmptyBox
│  ├─ atletas/              AtletaBanner
│  └─ comparador/           ClubeStatsCard, ChancesPanel
├─ composables/             useAtletas, useComparacao, useToast, useTituloPagina
├─ router/index.ts          rotas + guard de login
├─ services/                http.ts (fetch), clubes, atletas, torcedores, mappers
├─ stores/                  sessao (Pinia), clubes (Pinia)
├─ types/index.ts           contratos da API e modelos das telas
├─ utils/format.ts
└─ views/                   LoginView, CadastroView, AtletasView, ComparadorView
```

## Mapa JSF → Vue

| bra-jsf | bra-vue |
|---|---|
| `LayoutPadrao.xhtml` + `Header.xhtml` | `App.vue` + `AppHeader.vue` |
| `login.xhtml` / `LoginBean` | `LoginView.vue` + store `sessao` |
| `cadastro.xhtml` / `CadastroBean` | `CadastroView.vue` (criação e edição/exclusão) |
| `atletas.xhtml` / `AtletaBean` | `AtletasView.vue` + `useAtletas` |
| `comparador.xhtml` / `ComparacaoBean` | `ComparadorView.vue` + `useComparacao` |
| `SessaoFilter` | `router.beforeEach` |
| `*ApiService` + `ApiHttpClient` | `services/*` + `http.ts` |
| `p:growl` / `FacesUtil` | `ToastHost` + `useToast` |
| `p:selectOneMenu filter` | `BaseSelect` |
| `p:confirmDialog` | `ConfirmDialog` |

## Pontos de atenção
- A API não emite token no login (devolve só o torcedor) e libera todas as rotas (`permitAll`). A sessão fica no
  `sessionStorage` da aba e o guard de rotas é só de navegação; a segurança real depende de evoluir a API (JWT).
- Mensagens de validação da API têm o sufixo `(valor rejeitado: …)`; o front o remove para não exibir a senha digitada.
