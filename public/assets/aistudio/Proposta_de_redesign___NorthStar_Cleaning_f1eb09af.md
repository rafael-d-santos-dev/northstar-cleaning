# Proposta de redesign — NorthStar Cleaning

**Modo:** REDESIGN

**Objetivo:** transformar a landing page atual em uma experiência de contratação mais clara, confiável e memorável, preservando o nome, o símbolo da estrela/bússola e a base leve em Vite + JavaScript/CSS puro.

## Direção recomendada

### Conceito: “A casa encontra o norte”

A NorthStar não deve parecer apenas mais uma empresa de limpeza com cartões turquesa. O site deve usar a ideia de orientação como linguagem visual: o visitante entende rapidamente onde está, qual serviço combina com seu espaço e qual é o próximo passo.

A direção tem quatro palavras: **precisa, calma, doméstica e guiada**. Ela nunca deve parecer um marketplace genérico, uma startup SaaS ou uma página de descontos.

A proposta se afasta do padrão atual de “hero com promessa + três cards + preços + depoimentos”. A página passa a funcionar como uma rota curta de decisão:

1. reconhecer o tipo de espaço;
2. entender o nível de cuidado necessário;
3. ver como o atendimento funciona;
4. pedir uma estimativa com o mínimo de fricção.

## O que preservar

- O nome **NorthStar Cleaning**.
- O símbolo atual de telhado com estrela de quatro pontas, que é mais próprio da marca do que a maior parte dos elementos da interface.
- A base técnica atual: Vite, módulos ES, CSS customizado e Supabase opcional.
- O cuidado já presente com skip link, labels, feedback do formulário, navegação mobile e `prefers-reduced-motion`.
- A transparência de que o projeto é um conceito de portfólio e que dados, preços, contatos e depoimentos são ilustrativos.

## Diagnóstico do projeto atual

### O que já funciona

- `npm run lint`: **PASS** — `node --check main.js` executado sem erro.
- `npm run build`: **PASS** — Vite gerou o bundle de produção.
- O projeto tem uma estrutura simples e reversível.
- O formulário tem validação por campo, honeypot e estados de sucesso/erro.
- O símbolo visual da marca foi criado no código, sem depender de um logo externo.
- A imagem principal usa `srcset`, dimensões explícitas e `fetchpriority="high"`.

### Problemas de experiência e posicionamento

| Prioridade | Achado | Impacto | Recomendação |
|---|---|---|---|
| Alta | A primeira tela usa uma promessa genérica, três estatísticas e dois CTAs de peso semelhante. | O visitante ainda não sabe qual serviço escolher nem como o orçamento funciona. | Trocar estatísticas por uma escolha rápida de espaço e deixar um CTA principal único. |
| Alta | A trust bar apresenta “Award-Winning”, “500+”, “12+”, “4.9” e “100% Satisfaction” sem prova real. | O site diz que é conceito, mas a hierarquia visual dá aparência de prova comercial. | Remover da primeira versão ou substituir por benefícios verificáveis e sem números. |
| Alta | Preços fixos aparecem como planos recorrentes, embora o projeto também diga que os valores são fictícios. | Pode induzir uma expectativa comercial errada. | Usar “a partir de” somente com dados reais; enquanto isso, mostrar fatores de orçamento e CTA para estimativa. |
| Média | A página repete cartões arredondados, gradientes, sombras e badges em quase todas as seções. | A identidade se aproxima de um template de serviço genérico. | Reduzir a quantidade de cards e criar uma composição editorial com uma linha de rota e blocos assimétricos. |
| Média | O “Service Advisor” flutuante, o botão de WhatsApp desabilitado e o formulário competem pela atenção. | Há três caminhos de contato com estados diferentes. | Manter um único CTA persistente; colocar o advisor como etapa opcional da seção de escolha. |
| Média | A página é longa e concentra serviços, preços, reviews e legal em uma única rolagem. | O usuário precisa atravessar conteúdo de portfólio antes de pedir orçamento. | Encurtar a página principal e mover detalhes legais/case study para rotas ou modais secundários. |
| Baixa | `og:image` aponta para o asset padrão do Bolt. | Compartilhamentos sociais não representam a NorthStar. | Criar um OG image próprio com logo, nome e a composição do novo hero. |
| Baixa | O hero usa uma fotografia de banco genérica hospedada externamente. | A imagem não cria uma assinatura visual própria. | Substituir por fotografia autorizada ou por uma composição de detalhes de rotina, com direção de luz e enquadramento definidos. |

## Arquitetura de página proposta

### Navegação

A navegação deve ter quatro entradas: **Serviços**, **Como funciona**, **Sobre a abordagem** e **Orçamento**. O link de orçamento fica destacado como ação principal. “Pricing” deixa de ser um item global, porque o orçamento depende do tipo de espaço, frequência e escopo.

No mobile, a navegação abre em painel simples. O CTA “Pedir estimativa” permanece visível no rodapé da viewport apenas quando o usuário já passou do primeiro bloco. O botão deve levar ao formulário, não abrir um segundo canal fictício.

### Ordem da página

#### 1. Hero: orientação imediata

**Função:** responder em uma tela o que a empresa faz e qual é o próximo passo.

- Eyebrow: `Residential + Commercial cleaning`.
- Título sugerido para o conceito: `A cleaner space, with a clearer next step.`
- Texto curto sobre limpeza para casas e espaços de trabalho, sem criar novas promessas.
- CTA primário: `Request an estimate`.
- CTA secundário textual: `See how it works`.
- À direita, uma imagem vertical ou composição fotográfica de detalhe: mãos protegidas organizando uma bancada, tecido limpo, luz entrando pela janela. Evitar a foto genérica de duas pessoas sorrindo para a câmera.
- O símbolo NorthStar aparece como ponto de orientação no canto da composição, não como badge flutuante.

**Regra:** retirar estatísticas do hero até existirem números reais. O espaço deve ser usado para clareza, não para volume de prova.

#### 2. Escolha de espaço

**Função:** iniciar a decisão com uma pergunta que o visitante consegue responder.

Título: `What are we cleaning?`

Duas opções grandes, com imagem ou textura própria:

- `Home` — recurring care, deep clean, move-in or move-out.
- `Workplace` — office, retail or shared space.

Ao selecionar uma opção, o formulário recebe o contexto. Essa interação pode ser implementada sem biblioteca nova, usando botões acessíveis e estado visível.

#### 3. Serviços como rotas, não como cards iguais

**Função:** explicar o escopo sem criar uma grade de ícones.

Usar três faixas horizontais numeradas:

- `01 / Recurring care` — manutenção para manter o espaço em ordem.
- `02 / Deep reset` — limpeza detalhada para momentos de mudança ou recuperação.
- `03 / Workplace rhythm` — limpeza planejada para reduzir interrupções.

Cada faixa deve ter uma frase, três itens de escopo e um link `Choose this path`. Os itens devem ser confirmados pelo proprietário antes da publicação.

#### 4. Como funciona

**Função:** remover ansiedade antes do contato.

Uma linha de quatro passos:

1. Tell us about the space.
2. We clarify the scope.
3. You receive an estimate.
4. We agree on the schedule.

O quarto passo não deve dizer que um horário está confirmado antes de existir uma integração real. A interface deve usar “agree on the schedule” ou equivalente.

#### 5. Evidência de cuidado

**Função:** construir confiança sem depoimentos inventados.

Enquanto não houver material real, não mostrar nomes, estrelas ou números. Usar uma seção de “What we pay attention to” com detalhes operacionais que o proprietário confirmar, por exemplo: checklist, comunicação de acesso, produtos solicitados pelo cliente e proteção de superfícies.

Depoimentos reais podem voltar depois, com autorização e contexto.

#### 6. Orçamento

**Função:** converter a intenção em contato.

O formulário deve começar com a escolha de serviço e pedir apenas:

- nome;
- e-mail ou telefone, com preferência indicada;
- tipo de espaço;
- frequência desejada;
- tamanho aproximado ou descrição livre;
- observações importantes.

Se Supabase continuar sendo usado, o estado de sucesso deve dizer “request received and stored” apenas quando a resposta confirmar o armazenamento. Nunca usar “message sent” sem integração de envio.

#### 7. Rodapé

O rodapé deve separar claramente:

- links da empresa;
- contato configurado;
- privacidade;
- atribuição de portfólio.

A atribuição “Portfolio Concept” pode permanecer durante a apresentação. Ela deve ser visualmente secundária e não ocupar um badge fixo sobre a experiência principal.

## Sistema visual

### Cor

A paleta atual tem uma boa base de teal, mas usa teal, azul, verde, gradientes e cinzas ao mesmo tempo. A proposta reduz os papéis:

| Papel | Valor proposto | Uso |
|---|---|---|
| Ground | `#F4F1EA` | fundo quente principal, para afastar o aspecto clínico |
| Ink | `#172326` | títulos, navegação e texto forte |
| Deep field | `#123E3B` | blocos de orientação, rodapé e CTA final |
| Star accent | `#D5A84B` | apenas no símbolo, números de etapa e pequenos sinais de direção |
| Soft mint | `#DCEBE3` | superfícies secundárias e estados selecionados |
| White | `#FFFFFF` | formulário e áreas de leitura |

O dourado deve ser raro. Ele representa a estrela e não deve virar cor de botão ou decoração geral. O CTA primário pode continuar em deep teal para manter contraste e reconhecimento.

A taxa de contraste deve ser recalculada na implementação para cada par de texto e fundo. Neste documento, a acessibilidade visual está **NOT VERIFIED** porque não existe uma renderização do redesign.

### Tipografia

- Display: uma serif contemporânea com licença compatível e suporte a acentos, usada apenas em títulos grandes.
- Text/UI: `Inter`, `DM Sans` ou fonte local equivalente, com fallback de sistema.
- Títulos em sentence case, com poucas palavras em caixa alta.
- Eyebrows pequenos apenas quando ajudam a localizar a seção.
- Evitar usar peso 800 em todos os números e títulos.

A escolha final da fonte deve considerar licença, disponibilidade offline e suporte aos idiomas do conteúdo real.

### Composição

- Container amplo, com margem assimétrica em desktop.
- Hero em grade 5:7, com texto alinhado à esquerda e imagem vertical.
- Seções alternam entre blocos abertos e faixas densas.
- Bordas discretas em vez de sombras em todos os componentes.
- Raios menores: 8–14px para controles e 16px para superfícies maiores.
- Uma linha de rota fina, com pontos numerados, pode conectar “space → service → estimate”. Ela tem função de orientação e substitui parte dos badges decorativos.

### Imagem

A direção de imagem é documental e próxima. Priorizar detalhes do trabalho, luz natural, mãos, superfícies e transições entre “antes de começar” e “depois de concluir”. Não usar imagens de banco que mostrem uma limpeza perfeita demais ou pessoas posando.

Cada imagem deve chegar com origem, licença, proporção de corte e texto alternativo. Até que isso exista, usar placeholders visíveis no mockup ou manter a fotografia atual apenas como fallback.

## Movimento e interação

- Entrada de seção por opacidade e deslocamento curto, somente quando ajuda a leitura.
- A linha de rota pode revelar o próximo ponto ao entrar na viewport.
- A escolha `Home`/`Workplace` muda o resumo do formulário e o foco, sem deslocamento brusco.
- O advisor atual deve ser incorporado nessa etapa ou removido da primeira versão. Um chatbot flutuante não deve parecer um atendimento real quando é apenas um fluxo pré-definido.
- O WhatsApp deve ser um link real quando o número existir. Sem número configurado, mostrar um botão desabilitado com explicação, sem aparência de canal pronto.
- Respeitar `prefers-reduced-motion`; em mobile, reduzir distância, duração e quantidade de elementos animados.

## Experiência mobile

No telefone, a primeira tela deve conter apenas marca, promessa curta, imagem, CTA e a pergunta “What are we cleaning?”. A trust bar não deve virar uma faixa horizontal difícil de ler.

A escolha de serviço aparece antes dos detalhes. Os blocos de serviço podem usar acordeão ou expansão inline, mas nunca esconder a informação essencial apenas em hover.

O formulário deve ser uma coluna única. Botões primários devem ter pelo menos 44px de altura. O CTA fixo não pode cobrir campos, mensagens de erro ou o teclado virtual.

O redesign deve ser desenhado primeiro para 360–390px, depois expandido para tablet e desktop. Os pontos de quebra devem ser definidos pelo conteúdo, não apenas por dispositivos padrão.

## Plano de implementação

### Fase 1 — limpeza de conteúdo e estrutura

- Remover claims e números fictícios da primeira tela.
- Consolidar o CTA principal.
- Reorganizar a página na ordem proposta.
- Manter o formulário e o fluxo atual, alterando apenas os campos necessários.
- Remover ou integrar o advisor flutuante.

### Fase 2 — direção visual

- Atualizar tokens de cor, tipografia, radius e sombras.
- Reescrever a composição do hero e dos serviços.
- Preservar `logo.js` e adaptar as variáveis do símbolo.
- Criar estados de seleção, erro, sucesso e desabilitado coerentes.

### Fase 3 — conteúdo real e confiança

- Substituir placeholders por contatos, escopo, horários e preços confirmados.
- Trocar a imagem do hero por asset autorizado.
- Inserir depoimentos somente com consentimento.
- Criar OG image própria.
- Revisar privacidade e armazenamento com dados reais.

### Fase 4 — verificação

- Build e lint.
- Renderização em 360px, 768px e desktop.
- Teste de navegação por teclado.
- Teste de formulário com sucesso, erro, timeout e dupla submissão.
- Verificação de contraste dos principais pares.
- Verificação do caminho completo do formulário até Supabase, sem enviar dados pessoais reais.
- Verificação de `prefers-reduced-motion`.

## Entrega para implementação

**Stack recomendada:** manter Vite + JavaScript/CSS puro. O projeto é uma landing page com interações locais, e uma migração para React não é necessária para este redesign.

**Arquivos prováveis:** `main.js`, `style.css`, `assistant.js`, `assistant.css`, `logo.js` e `index.html`.

**Dependências novas:** nenhuma necessária para a direção proposta.

**Risco principal:** o formulário e a camada Supabase parecem funcionar como demonstração, mas a operação real precisa ser validada com regras de segurança, política de privacidade e endpoint configurado. A interface não deve prometer entrega de mensagem enquanto isso não estiver comprovado.

## Placeholders que precisam ser tratados antes de publicar

- `main.js`: telefone, WhatsApp, e-mail e endereço atuais são valores ilustrativos.
- `main.js`: preços, estatísticas, garantias, claims de seguro, premiações, equipe e avaliações são conteúdo de demonstração.
- `main.js`: depoimentos e nomes precisam ser removidos ou substituídos por material autorizado.
- `index.html`: `og:image` ainda aponta para o asset padrão do Bolt.
- `index.html`/`main.js`: o idioma e o texto final precisam ser confirmados para o público real.
- `assistant.js`: o Service Advisor é um fluxo pré-definido, não uma integração de IA.
- `main.js`: o fallback em memória não é armazenamento persistente.
- `main.js`: o botão de WhatsApp está desabilitado sem configuração real.
- Documentação legal: Privacy Policy e Terms são textos de demonstração e precisam de revisão antes de uso real.

## Status da proposta

| Dimensão | Status | Evidência |
|---|---|---|
| Inspeção estrutural do projeto | PASS | ZIP extraído e arquivos principais lidos. |
| Compatibilidade com stack atual | PASS | A proposta preserva Vite e JavaScript/CSS puro. |
| Lint atual | PASS | `npm run lint` executado. |
| Build atual | PASS | `npm run build` executado. |
| Direção visual | NOT VERIFIED | Proposta conceitual; não é uma renderização final. |
| Responsividade do redesign | NOT RUN | Nenhuma implementação foi alterada. |
| Contraste do redesign | NOT VERIFIED | Tokens propostos, sem renderização final e sem medição de todos os pares. |
| Fluxo real de contato | NOT VERIFIED | O projeto contém fallback de demonstração e integração Supabase opcional. |
| Implementação do redesign | NOT RUN | Esta entrega é uma especificação, não uma alteração no projeto. |

## Especialistas envolvidos

Foram carregados e aplicados nesta proposta: **ultimate-website-engineer**, **website-design-engineer**, **graphic-design-engineer** e **ultimate-creative-engineer**. O redesign foi especificado, mas não implementado.
