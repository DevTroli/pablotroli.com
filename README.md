# pablotroli.com

> Portfólio pessoal de **Pablo Troli** — Produto Digital, Agilidade e base prática em Engenharia de Software.

[![Live](https://img.shields.io/badge/live-pablotroli.com-1b4d3e?style=flat-square)](https://pablotroli.com)
[![Blog](https://img.shields.io/badge/blog-blog.pablotroli.com-161c24?style=flat-square)](https://blog.pablotroli.com)

---

## Sobre

`pablotroli.com` centraliza minha apresentação profissional voltada a **Produto Digital dentro de TI**: quem sou, minhas habilidades conectadas a evidências reais, cases alinhados ao currículo, escrita recente do [Troli's Mind](https://blog.pablotroli.com) e download do currículo atualizado em PDF.

Construído em **HTML, CSS e JavaScript puros**, sem frameworks e sem dependências de build.

---

## Stack e Infraestrutura

- **Frontend:** HTML semântico + CSS (design system editorial com tema claro/escuro) + JS puro
- **Tipografia:** Newsreader + Inter (Google Fonts)
- **Integração com blog:** consumo do feed RSS (`https://blog.pablotroli.com/index.xml`) com renderização segura via DOM e fallback estático
- **Hospedagem:** Vercel (`vercel.json` com headers de segurança e redirect `www → apex`)
- **Domínio e Analytics:** Cloudflare

---

## Estrutura

```text
pablotroli.com/
├── index.html          # Estrutura semântica (perfil, habilidades, cases, escrita, contato)
├── style.css           # Design system editorial claro/escuro e responsividade
├── main.js             # Toggle de tema, cópia de e-mail e integração RSS segura
├── vercel.json         # Headers de segurança (CSP) e redirect www -> apex
├── CV_PabloTroli.pdf   # Currículo atualizado (Produto Digital) em 1 página
├── og-image.png        # Card Open Graph (1200x630)
├── favicon.png         # Monograma PT
├── sitemap.xml         # Sitemap
└── robots.txt          # Diretrizes de indexação
```

---

## Migração para a Vercel (Checklist Rápido)

1. Importar `DevTroli/pablotroli.com` na **Vercel** (Framework Preset: `Other`, Build Command: vazio, Output Directory: `.`).
2. Em **Settings → Domains**, adicionar `pablotroli.com` (primário) e `www.pablotroli.com`.
3. No **Cloudflare DNS**, atualizar o registro de `pablotroli.com` e `www` conforme os valores fornecidos pela Vercel (`76.76.21.21` / `cname.vercel-dns.com`).
4. Após validar o deploy em `https://pablotroli.com`, desativar o GitHub Pages antigo nas configurações do repositório (e remover `CNAME` se desejar).

---

## Links

- **Portfólio:** https://pablotroli.com
- **Blog:** https://blog.pablotroli.com
- **LinkedIn:** https://www.linkedin.com/in/pablotroli/
- **Contato:** contato@pablotroli.com
