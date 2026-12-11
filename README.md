# Velha Amiga Tattoo — Landing Page (Prévia)

Site estático de uma página para o estúdio **Velha Amiga Tattoo** (Ipatinga/MG), feito em HTML5 semântico, CSS3 e JavaScript puro (vanilla), sem dependências externas ou etapa de build.

## Estrutura de arquivos

```text
├── index.html          # Estrutura da página, SEO, schema.org e bloco de artistas
├── css/
│   └── style.css       # Paleta, tipografia, grid responsivo e animações
├── js/
│   └── main.js         # WhatsApp centralizado, filtros, lightbox, horários e artistas
└── assets/
    └── img/            # Imagens placeholder prontas para substituição
```

## 1. Como trocar o número e as mensagens do WhatsApp

Abra o arquivo `js/main.js` e edite o bloco `WHATSAPP_CONFIG` logo no início do arquivo:

```js
const WHATSAPP_CONFIG = {
  phone: "5531991668888", // DDI + DDD + número, sem espaços ou símbolos
  messages: {
    geral: "Olá! Vim pelo site da Velha Amiga Tattoo e gostaria de mais informações.",
    orcamento: "Olá! Vim pelo site e quero um orçamento de tatuagem.",
    piercing: "Olá! Vim pelo site e quero agendar um piercing."
  }
};
```

Todos os botões do site (header, hero, piercing, CTA final, rodapé e botão flutuante) usam essa configuração automaticamente.

## 2. Onde inserir as fotos reais

Substitua os arquivos dentro da pasta `assets/img/` mantendo os mesmos nomes (ou atualize os caminhos no `index.html`, onde cada imagem está marcada com `<!-- TROCAR: assets/img/... -->`):

- **Hero:** `hero-destaque.jpg` (4:5) e `artista-destaque.jpg` (4:5)
- **Galeria:** `trabalho-01.jpg` até `trabalho-12.jpg`
- **Piercing:** `piercing-destaque.jpg` (4:5)
- **Artistas:** `artista-01.jpg` até `artista-04.jpg` (4:5)
- **O estúdio:** `estudio-tour.jpg` (16:9), `estudio-01.jpg` (1:1) e `estudio-02.jpg` (1:1)
- **Logo:** substitua o `<svg>` no header e no footer por `<img src="assets/img/logo.png" alt="Velha Amiga Tattoo">` quando o arquivo estiver pronto.

## 3. Onde editar os nomes e especialidades dos artistas

No `index.html`, dentro da seção `#artistas`, existe um único bloco `<script id="artists-data" type="application/json">`. Basta editar `nome`, `especialidade`, `foto`, `alt` e `mensagem` de cada profissional ali dentro. Se houver um 5º profissional, basta adicionar mais um item no array JSON.

> Lembre-se também de atualizar o nome no card pequeno do Hero (`#inicio`) se quiser destacar um profissional específico.

## 4. Como trocar a cor de destaque

No início de `css/style.css`, dentro de `:root`, ajuste as três variáveis de destaque:

```css
--accent: #b3342b;        /* cor principal dos botões e bordas */
--accent-hover: #8f2a22;  /* cor ao passar o mouse nos botões */
--accent-text: #d4473b;   /* tom mais claro para textos e números sobre fundo escuro */
```

## 5. Como publicar

Como é um site estático sem build, basta enviar toda a pasta do projeto:

- **Netlify Drop:** arraste a pasta do projeto em [app.netlify.com/drop](https://app.netlify.com/drop) para publicar na hora.
- **GitHub Pages:** envie os arquivos para um repositório no GitHub e ative **Settings → Pages → Deploy from a branch (`main` / root)**.
