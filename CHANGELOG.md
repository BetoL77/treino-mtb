# Changelog

Todas as mudanças importantes do app ficam registradas aqui.
O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e as versões seguem o [SemVer](https://semver.org/lang/pt-BR/).

## [Não lançado]

## [4.1.0] - 2026-12-30

### Adicionado
- Vídeos de todos os exercícios dos Treinos A, B e C, tocando dentro do painel.
- Botão "Voltar" no topo da tela Ajustes: volta para a aba de onde você veio (Resumo, Treinos ou Histórico), sem precisar ir até a barra de abas. Bom para o VoiceOver e para quem abre os Ajustes pelo botão "B" do Resumo.

### Alterado
- Treinos A, B e C trocados pelos do personal. A e B: força full body, com 6 exercícios de mobilidade, 8 de força e core e 2 alongamentos cada. C: 9 exercícios de mobilidade em 3 tri-sets.
- Séries, reps e descansos agora são fixos, como o personal passou (antes mudavam conforme a semana). O topo do treino mostra o esforço indicado (8–9 de 10).
- As cargas dos exercícios antigos continuam no histórico. Os exercícios trocados começam com registro novo.
- Conquistas "Agachamento 25" e "Supino 16" valem para os exercícios antigos e para os novos.

### Corrigido
- Observações do treino: o teclado do iPhone não cobre mais a caixa de texto. O bloco sobe com o teclado, a caixa cresce com o texto e a linha que está sendo escrita fica sempre visível (#82).
- Abrir o app não pausa mais o Spotify (nem outra música): o som do app agora toca junto. No bip do fim do descanso a música só abaixa por um instante e volta sozinha (#77).

## [4.0.2] - 2026-12-08

### Corrigido
- Flash branco curtinho antes da splash no iPhone: a tela de abertura do iOS agora é preta (imagens `apple-touch-startup-image` em `icons/splash/`, uma por tamanho de tela de iPhone).

## [4.0.1] - 2026-12-08

### Corrigido
- Tela branca de alguns segundos antes da splash ao abrir o app: o fundo preto vem antes de tudo, as fontes e a biblioteca do Supabase carregam sem travar a primeira tela, e o service worker não espera mais de 1,5 s pela rede (abre com a cópia guardada e atualiza por trás).

## [4.0.0] - 2026-12-08

Redesign dark inspirado no app Fitness do iPhone (épico #15).

### Adicionado
- Card de dados (título, ícone, número grande e legenda) nos números da home: Semana, Mês e Sequência (#16).
- Barra de abas fixa embaixo (Resumo · Treinos · Histórico · Ajustes) e saudação "Bom dia / Boa tarde / Boa noite, Beto" no Resumo (#17).
- Aba Ajustes simples com o e-mail da conta e o botão "Sair" (que saiu do fim da home) (#17).
- Tela Resumo (#18): card "Treino do dia" (letra na cor do treino, ciclo A/B/C e seta, sem botão "Começar"), semana em quadradinhos coloridos por treino, cards Corrida (km no mês), Sequência (semanas seguidas com 3 treinos) e Treinos no mês; botão "B" abre os Ajustes.
- Tela Treinos (#19): um card por treino com a letra na cor dele, exercícios principais e tempo estimado; estados "próximo", "em andamento" (x/y, com barrinha), "✓ feito" e aviso de ciclo zerado; card "Semana tipo" (A seg · B qua · C sex).
- Página do treino no visual novo (#20): card do topo com a letra, a fase e a barra de progresso na cor do treino; exercícios em cards por bloco, com o tempo ou o descanso do bloco; check redondo e tracinhos das séries na cor do treino; selo OPCIONAL e "última X km" na corrida; chip com a data; botão "Concluir treino" na cor do treino; barra do descanso mostra o próximo exercício.
- Painel do exercício no visual novo (#21): carga com botões − e + (dá para digitar também), descanso em destaque na cor do treino, uma linha por série, "Próximo: …" e "Concluir exercício"; evolução da carga (gráfico + últimas cargas) dentro do painel.
- Corrida: o painel registra a distância em km (gravada em `loads.run`), que soma no card Corrida do Resumo (#21).
- Tela acesa durante o treino (Wake Lock) e aviso sonoro do descanso tocando mesmo com o iPhone no silencioso, no iOS 17 ou mais novo (#21).
- Tela Histórico no visual novo (#23): "Meta de treinos cumprida" em %, barras finas empilhadas por treino A/B/C com legenda e períodos 6 semanas · 6 meses · 1 ano; cards Sequência (melhor), Treinos no total, Carga máxima e Corrida no mês; lista de sessões com a letra colorida e um resumo de uma linha (tocar abre o detalhe e o "Excluir").
- Tela Ajustes no visual novo (#24): card de perfil com a inicial, nome e e-mail; seção Conta com o **nome editável** (salvo na conta do Supabase e usado na saudação), e-mail e "Alterar senha" (em breve); seção Treino com a semana do programa e a meta semanal; botão "Sair".
- Tela de login no visual dark (#25): ícone da bike, campos cinza com borda verde no foco, botão "Mostrar/Ocultar" senha, "Entrando…" com carregando e botão "Tentar de novo" quando não há internet.
- Aviso de conexão no topo das telas (#25): "Carregando seu histórico…" na primeira abertura e "Sem conexão · mostrando os dados deste aparelho" com "Tentar de novo" quando o Supabase não responde ou a internet cai.
- App instalável (PWA) (#26): `manifest.json`, ícone da bike verde-limão na Tela de Início do iPhone (`icons/`), abre em tela cheia com a barra de status escura por cima do app (`viewport-fit=cover` + áreas seguras no topo e embaixo).
- Abertura animada (#26): bicicleta → capacete → halter em verde-limão sobre fundo preto, em loop de 5 s; some sozinha quando o app sabe se mostra o login ou os treinos (mínimo ~0,5 s). Com "reduzir movimento" ligado, mostra só a bike parada.
- Service worker (`sw.js`) (#26): guarda os arquivos do app para abrir mesmo sem internet; com internet, sempre carrega a versão mais nova. Os dados do Supabase não passam pelo cache.
- Vídeo do exercício dentro do app (#22): o painel mostra a miniatura do vídeo escolhido para cada exercício dos treinos A, B e C; tocar abre o player do YouTube ali mesmo (Shorts em pé), sem sair do app. O vídeo continua tocando enquanto você marca séries ou mexe na carga, e para ao fechar o painel. Link "Abrir no YouTube" de reserva, caso algum vídeo não carregue.

### Alterado
- "Limpar marcações" agora pede confirmação antes de apagar (#20).
- Chamadas ao Supabase desistem depois de 8 s (12 s no login), em vez de ficarem presas em "Salvando…"; o treino concluído sem conexão avisa "treino guardado neste aparelho" e é enviado quando a conexão voltar (#25).
- O botão ▶ do vídeo saiu da lista de exercícios; continua só no painel do exercício (#20).
- No painel, o ▶ vermelho que abria uma busca no YouTube foi trocado pelo vídeo escolhido de cada exercício (#22).
- Visual dark do redesign v4.0 (#16): fundo preto, cards cinza `#1C1C1E`, destaque verde-limão `#B4FF39`; cores dos treinos A/B/C definidas para as próximas telas.
- Fonte Google Sans Flex (reserva: Inter), com números em peso leve (300) e títulos menos pesados.
- Checks redondos e títulos de bloco em cinza na página do treino.

- Gráficos antigos de treinos por semana/mês, tabelas e o seletor "Evolução de carga" do Histórico; a evolução agora fica no painel de cada exercício (#23).
- Tema claro e o botão de trocar tema (#16).

## [3.0.0] - 2026-12-06

### Adicionado
- Tela de login (e-mail e senha) com Supabase Auth; botão "Sair" no fim da home (#13).
- Histórico e rascunho do treino salvos no Supabase (tabelas `sessions` e `drafts`), sincronizados entre aparelhos.
- Reserva no aparelho: sem internet, o app abre com a última cópia e o treino concluído fica guardado e é enviado quando a conexão voltar.
- Código publicado no GitHub e no GitHub Pages.

- Armazenamento do Claude (`claude.use("db")`): o app agora roda fora do Claude, no GitHub Pages.

## [2.8.0] - 2026-12-06

### Alterado
- Exercícios opcionais (blocos com "(opcional)" no título, hoje só a corrida leve do A e do B) não aparecem mais como pendentes no "Concluir treino" (#3).
- Barra de progresso e total de exercícios contam só os obrigatórios (A = 13, B = 14); os opcionais aparecem à parte, ex.: "13 de 13 exercícios feitos · opcional: 0/1".
- Histórico: o contador de cada sessão mostra só os exercícios obrigatórios (inclusive nas sessões já salvas com a corrida no total).

## [2.7.0] - 2026-12-06

### Alterado
- Treino B: leg press unilateral no lugar do peck deck.

## [2.6.0] - 2026-12-06

### Adicionado
- Treino B: peck deck unilateral (voador), entre a remada curvada e o hip thrust.
- Treinos A e B: bloco "Cardio (opcional)" com corrida leve na esteira (20 min).

## [2.4.0] – 2026-11-21

### Corrigido
- iPhone: com o painel do exercício aberto, a página de baixo não rola mais. O teclado fecha junto com o painel e a página volta ao ponto onde estava.

### Adicionado
- "Concluir treino" com exercícios pendentes pede confirmação e lista o que falta.

### Alterado
- Regra do ciclo: zera ao concluir o C ou ao completar A, B e C em qualquer ordem. O "próximo" pula os treinos já feitos no ciclo.

## [2.3.0] – 2026-11-20

### Adicionado
- Home com os 3 cards de treino e a seção "Resultados".
- Página própria para cada treino, com botão "Voltar" e rota por hash (`#A`, `#B`, `#C`).
- Card "em andamento" e confirmação antes de descartar um treino em andamento.

- Navbar do rodapé.

## [2.2.0] – 2026-11-20

### Alterado
- Treino C mais enxuto: 5 exercícios removidos e tempos dos blocos ajustados.

## [2.1.0] – 2026-11-19

### Alterado
- Check da lista maior, com área de toque ampliada.
- Check e séries sincronizados. Marcar a última série conclui o exercício.

## [2.0.0] – 2026-11-16

### Adicionado
- Rascunho salvo na nuvem (corrige os checks que sumiam ao ir pro YouTube).
- Painel por exercício, timer de descanso e bi-set/tri-set guiados.
- Rotação A → B → C pelo último treino feito.

## [1.0.0] – 2026-11

- Primeira versão do web app (abandonada).
