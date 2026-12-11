# Alemão Lava Rápido — Itens para confirmar com o proprietário

Prévia **não publicada**. Nada abaixo foi inventado: são itens que ainda dependem do proprietário.
Ao confirmar cada um, basta editar `src/config/business.ts`. O comando `npm run pendencias` mostra o que ainda falta.

## 1. Autorização das fotos reais (obrigatório antes de publicar)
Veja `revisao/fotos-para-autorizacao.jpg` (fotos numeradas de 1 a 9).

- [ ] Quem tirou as 9 fotos do perfil no Google Maps: o próprio Alemão ou clientes?
- [ ] Se foram clientes: autorização por escrito de cada autor (uma mensagem de WhatsApp já serve como registro).
- [ ] Os donos dos veículos concordam com a exibição dos carros? A placa da BMW já está desfocada e nas demais a placa não aparece.
- [ ] Se alguma foto não for autorizada, ela pode ser retirada da lista `gallery` sem prejuízo do layout (a grade se ajusta).

| Nº | Foto | Onde aparece |
|---|---|---|
| 1 | Ferrari 296 (frente) | Sobre |
| 2 | Porsche 911 preto | Sobre |
| 3 | Ferrari 296 (lateral) | Galeria |
| 4 | Porsche 911 azul | Galeria |
| 5 | Lamborghini Urus | Galeria |
| 6 | BMW X3 | Galeria |
| 7 | Porsche Cayenne Coupé | Galeria |
| 8 | Mercedes-Benz GLB | Galeria |
| 9 | Porsche Boxster | Galeria |

## 2. Imagens ilustrativas de origem desconhecida
Veja `revisao/imagens-ilustrativas-e-alternativas.jpg`.

- [ ] **Abertura (Ferrari com espuma e luz azul):** de onde veio? Se foi gerada por IA pelo próprio cliente, confirmar que a ferramenta permite uso comercial. A imagem também mostra o emblema da Ferrari.
  - Alternativa segura já preparada (Unsplash, uso comercial livre): `/images/alternativas/hero-alternativa-estudio`. Para trocar, altere `heroImage.src` e `heroImage.alt`.
  - Se a alternativa for usada na abertura, troque também a foto de Cristalização pela reserva `/images/alternativas/cristalizacao-alternativa`, para não repetir imagem.
- [ ] **Higienização (banco de couro):** mesma pergunta sobre a origem.
- [ ] **Novas fotos dos cards (enviadas pelo cliente em dez/2026):**
  - **Lavagem (BMW com espuma):** a placa original exibia a marca **"CARISMATIC"**, o que indica que a foto é de outro estúdio de estética. A placa foi trocada por uma placa lisa, mas isso **não resolve os direitos autorais**: é preciso autorização do autor ou trocar por foto própria/licenciada.
  - **Limpeza interna (profissional com pincel):** veio de uma captura do Google Imagens; o site de origem é desconhecido. Confirmar a licença.
  - **Polimento (politriz em carro azul):** origem desconhecida. Confirmar a licença.
  - Alternativa mais segura para as três: **fotografar os serviços reais no próprio Alemão.**
- [x] ~~Polimento (dois Porsches em estúdio)~~: retirada anteriormente por risco de direitos autorais (arquivo em `revisao/imagens-retiradas/`, não publicado).

## 3. Logo
- [ ] Frase curva dentro do selo: **"lavagens e estética automotiva"** (plural, como lido no logo original). Está correto?
- [ ] Ano: **"Desde 2018"**. No original de baixa resolução o último dígito é ilegível (pode ser 2018, 2016 ou 2010). Qual é o ano correto? (Deixar vazio remove a linha.)
- [ ] O proprietário aprova a versão redesenhada (`public/images/logo/logo-alemao.png`)? Existe o arquivo original da logo em alta resolução?

## 4. Serviços
Hoje aparecem 6 categorias **sugeridas**, sem preços nem condições:
Lavagem automotiva · Limpeza interna · Higienização · Polimento · Cristalização · Estética automotiva.

- [ ] Quais desses serviços o Alemão realmente oferece? Algum deve sair ou entrar?
- [ ] As descrições curtas de cada card estão adequadas?
- [ ] Deseja exibir preços? (Hoje o site direciona tudo para o WhatsApp.)
- [ ] O serviço de **buscar e entregar o carro**, citado em um depoimento, é oferecido oficialmente? Se for, pode virar um card. Hoje ele só aparece no depoimento.

## 5. Dados já confirmados (apenas validar com o proprietário)
- [ ] Nome: Alemão Lava Rápido e Estética Automotiva
- [ ] Endereço: Av. Jamaris, 40 - Indianópolis, São Paulo - SP, 04078-000
- [ ] Telefone/WhatsApp: (11) 95495-5448, e a mensagem automática do WhatsApp
- [ ] Horários: segunda a sexta, 08h às 18h · sábado e domingo fechado. Há feriados ou horário de almoço a informar?
- [ ] Os 3 depoimentos podem ser exibidos sem nome (como estão)?
- [ ] Nota 4,8 e 25 avaliações. Os números mudam com o tempo; atualizar perto da publicação.

## 6. Antes da publicação (não fazer agora)
- [ ] Redes sociais: Instagram e Facebook oficiais, se existirem (não aparecem enquanto estiverem vazios).
- [ ] Domínio definitivo (`siteUrl`).
- [ ] O build mostra um aviso automático enquanto houver pendências de imagem, serviços ou domínio.
