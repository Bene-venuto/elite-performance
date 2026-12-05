# ELITE PERFORMANCE

> **Precisão no treino. Excelência no resultado.**

Landing page responsiva para uma academia / estúdio de treinamento premium, com visual tecnológico em tons de **roxo** e **azul**. Projeto demonstrativo feito com HTML, CSS e JavaScript puros, sem frameworks nem etapa de build.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/status-demonstrativo-8b5cf6)

## Visão geral

A página apresenta a proposta da marca, a estrutura e os serviços, o método de trabalho, os planos e um formulário de contato que envia a mensagem direto pelo WhatsApp.

### Destaques

- **Hero tecnológico:** foto com filtro roxo e azul, grade de fundo, brilhos animados e rede de partículas em `<canvas>` que reage ao mouse.
- **Painel HUD:** card animado "Ciclo de evolução" com barras de progresso.
- **Glassmorphism:** cards translúcidos com efeito de spotlight que acompanha o cursor.
- **Planos:** três opções, com destaque em gradiente para o plano *Private*.
- **Contato via WhatsApp:** o formulário monta a mensagem e abre o `wa.me` em nova aba.
- **Interações:** menu fixo com desfoque, barra de progresso de scroll e revelação de seções ao rolar.
- **Responsivo:** layout adaptado para desktop, tablet e celular, com menu mobile.
- **Acessível:** respeita `prefers-reduced-motion`, usa `aria-label`/`aria-expanded` no menu e labels nos campos.

## Estrutura do projeto

```
.
├── index.html   # Marcação e conteúdo
├── styles.css   # Estilos, tema e responsividade
├── script.js    # Menu, scroll, partículas e formulário
└── README.md
```

## Como executar

Não há dependências. Escolha uma das opções:

**1. Abrir direto no navegador**

Dê duplo clique em `index.html`.

**2. Servidor local (opcional)**

```bash
# Python
python3 -m http.server 8080

# ou Node
npx serve .
```

Depois acesse `http://localhost:8080`.

## Personalização

### Cores

As cores ficam em variáveis CSS no início do `styles.css`:

```css
:root {
    --bg: #070618;
    --violet: #8b5cf6;
    --indigo: #6366f1;
    --blue: #3b82f6;
    --cyan: #38bdf8;
}
```

### WhatsApp

Troque o número `5511999999999` (formato: DDI + DDD + número) em:

- `index.html`: nos três links dos planos;
- `script.js`: na função de envio do formulário (`wa.me/...`).

Atualize também o número exibido na seção de contato.

### Textos, planos e preços

Edite diretamente o `index.html`. Os valores atuais são **ilustrativos**.

### Imagem do hero

A imagem de fundo é definida em `.hero` no `styles.css`, via URL do Unsplash. Para usar uma foto própria, substitua a URL por um arquivo local (por exemplo `img/hero.jpg`).

## Publicação no GitHub Pages

1. Envie os arquivos para um repositório no GitHub.
2. Vá em **Settings → Pages**.
3. Em **Build and deployment**, selecione **Deploy from a branch**.
4. Escolha a branch `main` e a pasta `/ (root)`, depois clique em **Save**.
5. A página ficará disponível em `https://Bene-venuto.github.io/elite-perfomance/`.

## Tecnologias

- HTML5 semântico
- CSS3 (variáveis, Grid, Flexbox, `backdrop-filter`, animações)
- JavaScript (ES6+): `IntersectionObserver`, Canvas API e `FormData`
- Fontes: [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk) e [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)
- Imagem: [Unsplash](https://unsplash.com)

## Aviso

Este é um **projeto demonstrativo**. Nome da marca, valores, contatos e horários são fictícios e não representam um negócio real.

## Licença

Defina a licença de sua preferência (por exemplo, [MIT](https://choosealicense.com/licenses/mit/)) e adicione o arquivo `LICENSE` ao repositório.
