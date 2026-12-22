# Treino MTB 🚵

App pessoal de treino com foco em mountain bike: força e mobilidade, 3 vezes por semana.

**Versão online:** https://betol77.github.io/treino-mtb/ (o acesso é com login)

## Treinos

| Treino | Foco |
|---|---|
| **A** | Força full body: back squat, supino, búlgaro, Romanian unilateral, serrote |
| **B** | Força full body: terra, puxada, passada, flexora, lombar, panturrilhas |
| **C** | Mobilidade em 3 tri-sets (sem carga) |

Semana tipo: Seg A · Ter bike · Qua B · Qui bike · Sex C · Sáb bike longo · Dom descanso.

## O que o app faz

- Resumo com o treino do dia, o ciclo A/B/C, a corrida do mês e a sequência de semanas
- Página de cada treino com checks, séries, carga e o vídeo de cada exercício dentro do app
- Timer de descanso, com bi-set e tri-set guiados
- Histórico com a meta de treinos, as sessões feitas e a evolução de carga de cada exercício
- Conquistas que aparecem conforme os treinos avançam
- Ajustado para o VoiceOver do iPhone

## Como funciona

- O app é uma página única (`index.html`), publicada no GitHub Pages.
- O login e os dados (histórico e treino em andamento) ficam no [Supabase](https://supabase.com/), sincronizados entre os aparelhos.
- É um PWA: dá para adicionar à Tela de Início do iPhone e abrir em tela cheia.
- **Sem internet:** depois do primeiro acesso, o app abre com a última cópia guardada no aparelho. O treino concluído fica salvo e é enviado quando a conexão volta. Os vídeos precisam de internet.

## Roadmap

- [x] Fase 1: código no GitHub + GitHub Pages
- [x] Fase 2: fluxo com issues, branches e pull requests
- [x] Fase 3: login e dados no Supabase
- [x] Redesign dark + PWA (v4.0)
- [ ] Fase 4: app com Expo (React Native), testado no Expo Go
- [ ] Fase 5: checagens automáticas com GitHub Actions

Histórico de versões: veja o [CHANGELOG](CHANGELOG.md).
