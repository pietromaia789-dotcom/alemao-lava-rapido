# Alemão Lava Rápido e Estética Automotiva — Site institucional

Site one-page em **React + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide**.

```bash
npm install
npm run dev       # desenvolvimento (http://localhost:5173)
npm run build     # build de produção em dist/
npm run preview   # serve o build localmente
```

## Onde editar as informações

**Todos os dados comerciais ficam em `src/config/business.ts`:** nome, telefone/WhatsApp, mensagem padrão,
endereço, horários, nota e avaliações, serviços, fotos da galeria, textos de SEO e links.
Título, descrição, Open Graph e dados estruturados (JSON-LD) do `index.html` são gerados a partir
desse arquivo no build (plugin em `vite.config.ts`).

### Pendências a confirmar com o proprietário
- **Serviços** (`services`, marcados com `confirmed: false`): são as categorias sugeridas no briefing,
  com descrições genéricas, sem preços nem condições.
- **`siteUrl`**: preencher com o domínio definitivo para gerar URLs absolutas de Open Graph e o link canônico.
- **Instagram / Facebook**: campos vazios (nada é exibido enquanto não forem preenchidos).

## Pendências antes de publicar
Veja `revisao/CONFIRMACOES-PROPRIETARIO.md`. Para listar a situação de direitos de cada imagem:

```bash
npm run pendencias
```

O `npm run build` também exibe um aviso enquanto houver pendências.

## Status de funcionamento
`src/lib/hours.ts` calcula "Aberto agora / Fechado agora" no fuso **America/Sao_Paulo**,
independentemente do fuso do visitante, e destaca o dia atual na tabela de horários.

## Imagens (`public/images/`)
Cada imagem existe em `.jpg` e `.webp`, nas versões completa e `-sm` (para celulares).
Para regenerar: `python3 scripts/process-images.py <pasta_originais> <pasta_unsplash>`.

| Pasta | Conteúdo | Origem |
|---|---|---|
| `gallery/` | Ferrari 296 (2), Porsche 911 (2), Boxster, Cayenne, Urus, BMW X3, Mercedes GLB | **Fotos reais** do estabelecimento (Google Maps). Recortadas para remover a interface; placa da BMW desfocada. |
| `hero/` | Esportivo com espuma e luz azul | Ilustrativa (fornecida pelo cliente) |
| `services/limpeza-interna`, `higienizacao` | Interior em couro | Ilustrativas (fornecidas pelo cliente) — **origem a confirmar** |
| `services/lavagem`, `polimento`, `cristalizacao`, `estetica-automotiva` | Jato de água; esportivo em garagem; carro em estúdio; espuma | Ilustrativas — Unsplash (licença Unsplash, uso comercial livre) |
| `alternativas/` | Opções seguras (Unsplash) para a abertura e reserva para Cristalização | Não usadas por enquanto |
| `logo/` | `logo-alemao.png` (versão refinada), `logo-alemao-original.png` | Selo original do cliente |
| `branding/social-share.jpg` | Imagem 1200×630 para compartilhamento | Gerada a partir da hero |

No site, toda imagem leva o selo **"Foto real"** ou **"Imagem ilustrativa"**. A galeria usa apenas fotos reais.

O logo vetorial está em `src/components/Logo.tsx` (`LogoBadge`); o favicon, em `public/favicon.svg`.
