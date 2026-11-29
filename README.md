# Crie um site completo para a BARBEARIA IMPERIAL, uma barbear

Site feito no BASAN Dev. Os arquivos são seus: hospede onde quiser, de graça, sem depender da BASAN.

## Ver no computador

Abra o `index.html` no navegador, ou rode um servidor local na pasta:

```
npx serve .
```

## Hospedar

Dica: o jeito mais simples é o botão **Publicar na minha Cloudflare** no BASAN Dev (Prévia → Leve seu site para qualquer lugar): com um token da sua conta Cloudflare (grátis), o site vai para a sua conta em um clique, sem .zip. Os passos abaixo são para quem prefere fazer à mão ou usar outro serviço.

### Cloudflare Pages (recomendado, plano grátis)
1. dash.cloudflare.com → Workers e Pages → Criar → Pages → **Enviar ativos** (Upload assets).
2. Dê um nome, arraste esta pasta (ou o .zip) e clique em Implantar. O site fica em `https://NOME.pages.dev`.
3. Com Git: Criar → Pages → **Conectar ao Git** → escolha o repositório; comando de build vazio e pasta de saída `/` (ou `dist` se houver build).

### Netlify
- Mais rápido: app.netlify.com/drop e arraste esta pasta.
- Com Git: Add new site → Import an existing project → escolha o repositório; build vazio, publish directory `.`.

### Vercel
1. vercel.com/new → Import Git Repository (ou `npx vercel` dentro da pasta).
2. Framework Preset: **Other**; build e output vazios.

### GitHub Pages
1. Crie um repositório no GitHub e envie estes arquivos.
2. Settings → Pages → Build and deployment → Source: **Deploy from a branch** → branch `main`, pasta `/ (root)` → Save.
3. Em 1–2 minutos o site fica em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.
   (O arquivo `.nojekyll` já está aqui para o GitHub servir todos os arquivos como estão.)

### Hospedagem tradicional (cPanel, FTP)
Envie todos os arquivos (com as pastas) para `public_html` pelo Gerenciador de Arquivos ou por FTP, com o `index.html` direto dentro de `public_html`. O BASAN Dev não gera PHP: é um site estático e funciona em qualquer hospedagem.

## Se o projeto tem servidor (worker.js, schema.sql)
O `worker.js` e o banco D1 (`schema.sql`) só funcionam na Cloudflare (Workers + D1): use o botão Publicar na minha Cloudflare, ou crie o Worker e o banco D1 no painel. Netlify, Vercel, GitHub Pages e hospedagens comuns servem só a parte estática; lá a parte de servidor precisa ser refeita no serviço deles (ex.: Netlify/Vercel Functions com um banco próprio).

## Domínio próprio
- **Cloudflare**: o domínio precisa estar na sua conta Cloudflare (Adicionar um domínio → troque os nameservers no site onde você comprou o domínio). Depois: Worker/Pages → Domínios personalizados → digite o endereço; DNS e HTTPS são automáticos.
- **Netlify**: Domain management → Add a domain. No DNS do seu domínio: `www` CNAME para `SEU-SITE.netlify.app`; o domínio sem www usa o registro A que a Netlify mostrar.
- **Vercel**: Settings → Domains → Add. A Vercel mostra o registro exato (CNAME para `www`, A para o domínio sem www).
- **GitHub Pages**: Settings → Pages → Custom domain. No DNS: `www` CNAME para `SEU-USUARIO.github.io`; o domínio sem www usa os registros A que a página de ajuda do GitHub Pages lista.
- **Hospedagem tradicional**: aponte os nameservers (ou o registro A) para os que a hospedagem informar.
Use sempre os valores que o painel de cada serviço mostrar; a propagação leva de minutos a algumas horas.

## Dados salvos no navegador
Se o site guarda dados no navegador (localStorage), eles ficam no aparelho de quem usa e não mudam de lugar com o site. Use o botão de backup do app para levar os dados.
