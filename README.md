# CODE THONY — Hub Pessoal & Portfólio

Hub pessoal e portfólio de engenharia de software de **Gabriel Anthony (Code Thony)**. Projetado com estética **Cyberpunk 2077 (HUD / Night City)** para centralizar projetos próprios, soluções para clientes, logs técnicos, materiais abertos (*Data Vault*) e canais diretos de contato.

Construído como uma aplicação estática leve, rápida e sem dependência de backend ou frameworks pesados.

---

## Estrutura do Projeto

```text
code-thony/
├── frontend/
│   ├── index.html              — Home (Hero cinematográfico, Sticky Curtain Reveal, Projetos, Stack e Logs)
│   ├── projetos.html           — Vitrine filtrável de projetos e sistemas (próprios e clientes)
│   ├── blog.html               — Logs & Brain Dump com filtro por tags e modal de leitura HUD
│   ├── docs.html               — Docs & Data Vault (guias, PDFs, roadmaps e templates gratuitos)
│   ├── contato.html            — Canais diretos, status de disponibilidade e formulário HUD
│   ├── assets/                 — Imagens de capa e fontes
│   ├── css/
│   │   ├── main.css            — Estilos base, layout, tipografia, gradiente do Hero e responsividade
│   │   ├── components.css      — Cards HUD (Data Shards), botões chanfrados, filtros e modais
│   │   └── animations.css      — Transições, fade-in, glitch sutil e efeitos de hover
│   └── js/
│       ├── main.js             — Intersection Observer, navbar, menu mobile, filtros e modal de logs
│       ├── neural-bg.js        — Animação de rede neural em HTML5 Canvas
│       └── blackwall-scroll.js — Transição Sticky Curtain Reveal, parallax do Hero e Decode Reveal
├── Image/
│   └── logo.png                — Logo da árvore neural (navbar, footer e favicon)
└── README.md
```

---

## Como Executar

Basta abrir o arquivo `frontend/index.html` em qualquer navegador moderno (ou usar uma extensão como *Live Server*). Não exige etapa de build nem servidor backend.

```bash
open frontend/index.html        # macOS
start frontend/index.html       # Windows
xdg-open frontend/index.html    # Linux
```

---

## Identidade Visual

### Paleta de Cores

| Uso | Cor | Referência |
| :--- | :--- | :--- |
| Fundo Principal | `#0A0A0F` | Base escura de alto contraste |
| Superfície / Cards | `#111118` | Containers HUD e *Data Shards* |
| Destaque Primário | `#FCEE0A` | Amarelo Cyberpunk (CTAs, bordas ativas, detalhes HUD) |
| Destaque Secundário | `#00F0FF` | Ciano Neon (links, tags técnicas, linha de energia) |
| Status / Alerta | `#FF003C` | Vermelho/Magenta (badges de status online) |

### Tipografia

* **Títulos:** `Orbitron` — geométrica, futurista e de alto impacto
* **Corpo:** `Rajdhani` — limpa, técnica e legível
* **Metadados & HUD:** `JetBrains Mono` — monoespaçada para códigos, badges e tags

---

## Tecnologias Utilizadas

* **HTML5** semântico e acessível
* **CSS3** (Custom Properties, Grid, Flexbox, `clip-path`, `position: sticky` e Media Queries)
* **JavaScript Vanilla (ES6+)** modular, sem dependências externas
* **HTML5 Canvas** (rede neural interativa e partículas no Hero)
* **SVG Inline** (animação interativa de digitação do título `CODE THONY`)
* **Intersection Observer API & `requestAnimationFrame`** (animações fluidas a 60 FPS com suporte a `prefers-reduced-motion`)

