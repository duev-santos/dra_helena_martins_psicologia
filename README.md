# Dra. Helena Martins - Psicologia Clínica

Site institucional estático e responsivo para apresentar os serviços da Dra. Helena Martins, psicóloga clínica. O projeto foi desenvolvido como uma aplicação de página única (SPA), com navegação por seções, blog integrado e modal de agendamento pelo WhatsApp.

## Visão geral

O site oferece uma experiência acolhedora e voltada para atendimento presencial em São Paulo e online para todo o Brasil.

Principais páginas e recursos:

- Página inicial com apresentação dos serviços
- Perfil profissional e trajetória
- Especialidades e áreas de atuação
- Informações sobre como funciona a psicoterapia
- Perguntas frequentes em formato accordion
- Blog com artigos e modal de leitura
- Modal de agendamento com envio de formulário para o WhatsApp
- Navegação adaptada para dispositivos móveis
- Imagens locais e recursos visuais com fallback

## Tecnologias

- HTML5
- CSS3
- JavaScript puro
- Tailwind CSS via CDN
- Google Fonts
- Unsplash e imagens locais

Este projeto não utiliza framework ou processo de build. Os arquivos podem ser publicados diretamente em qualquer hospedagem estática.

## Estrutura do projeto

```text
.
├── assets/
│   ├── favicon.svg
│   ├── helena.jpg
│   └── helena_home.jpg
├── css/
│   └── styles.css
├── js/
│   ├── main.js
│   └── tailwind-config.js
├── index.html
└── README.md
```

## Como executar localmente

Não é necessária instalação de dependências.

### Opção 1: abrir diretamente no navegador

Abra o arquivo `index.html` no navegador.

### Opção 2: usar um servidor local

Na raiz do projeto, execute:

```bash
python3 -m http.server 8000
```

Em seguida, acesse:

```text
http://localhost:8000
```

## Configuração do WhatsApp

O formulário de agendamento utiliza o arquivo `js/main.js`.

Substitua o valor de exemplo pela forma pública oficial da profissional, usando somente os dígitos do país e da região:

```js
const WHATSAPP_NUMERO = '55DDDNUMERO';
```

Exemplo:

```js
const WHATSAPP_NUMERO = '5511987654321';
```

Ao enviar o formulário, os dados preenchidos são adicionados à mensagem aberta no WhatsApp.

## Personalização

### Informações e textos

Os conteúdos institucionais estão diretamente no `index.html`. Os dados dos artigos e das perguntas frequentes estão no `js/main.js`.

### Cores e fontes

As configurações visuais do Tailwind estão em `js/tailwind-config.js`:

- `cream`, `sand` e `serene`: paleta principal
- `espresso`: cores de texto
- `Instrument Serif`: títulos
- `Plus Jakarta Sans`: corpo do texto
- `Caveat`: detalhes caligráficos

Estilos globais adicionais podem ser alterados em `css/styles.css`.

### Imagens

As fotografias locais ficam na pasta `assets/`:

- `helena_home.jpg`: imagem principal da página inicial
- `helena.jpg`: imagem da página sobre
- `favicon.svg`: ícone exibido na aba do navegador

As imagens externas e os fontes dependem de conexão com a internet.

## Publicação

Por ser um site estático, o projeto pode ser publicado em serviços como GitHub Pages, Netlify ou Vercel.

Para o GitHub Pages:

1. Faça o envio das alterações para o repositório.
2. Acesse **Settings > Pages** no GitHub.
3. Selecione a branch principal como fonte.
4. Aguarde a publicação.

## Manutenção

Antes de publicar em produção:

- Substitua o número de WhatsApp fictício.
- Confirme nome, registro profissional e dados de contato.
- Revise textos e informações clínicas.
- Teste os modais e a navegação em celular e desktop.
- Verifique se todas as imagens estão disponíveis.

