# Yu-Gi-Oh! RPG Retro + Mini-Jogo Jokenpô

## Descrição

Este projeto é um **jogo de cartas inspirado em Yu-Gi-Oh!** com uma estética de RPG retro dos anos 80, desenvolvido em **HTML, CSS e JavaScript**.  
Além do duelo de cartas, o projeto inclui um **mini-jogo de Jokenpô** integrado, permitindo partidas rápidas contra o computador.

O projeto também apresenta:  

- Vídeo de fundo full screen com overlay escuro para maior imersão.  
- Flip das cartas mostrando a frente apenas ao clicar em Ataque ou Defesa.  
- Sons de invocação, vitória e derrota.  
- Placar dinâmico para cartas e Jokenpô.  

---

## Estrutura do Projeto

yugioh-rpg-jokenpo/
│
├─ index.html
├─ README.md
├─ src/
│ ├─ assets/
│ │ ├─ video/
│ │ │ └─ yugi.mp4
│ │ ├─ audios/
│ │ │ ├─ egyptian_duel.mp3
│ │ │ ├─ win.wav
│ │ │ └─ lose.wav
│ │ └─ rpg/
│ │ ├─ dragon.png
│ │ ├─ magician.png
│ │ ├─ exodia.png
│ │ └─ card-back.png
│ │
│ ├─ scripts/
│ │ └─ engine.js
│ │
│ └─ styles/
│ ├─ reset.css
│ ├─ main.css
│ ├─ buttons.css
│ └─ containers_and_frames.css

---

## Funcionalidades

### Jogo de Cartas

- Seleção de carta aleatória para jogador e inimigo.  
- Cartas inicialmente mostram o verso (`card-back`).  
- Ao clicar em **Ataque** ou **Defesa**, as cartas viram revelando o personagem.  
- Comparação de valores de ataque ou defesa e atualização do placar.  
- Sons: invocação, vitória e derrota.  

### Mini-Jogo Jokenpô

- Escolha entre Pedra, Papel ou Tesoura.  
- Computador escolhe aleatoriamente.  
- Resultado exibido com atualização de placar.  

### Visual

- Fonte retrô estilo arcade (`Press Start 2P`).  
- Vídeo de fundo com overlay escuro.  
- Estilo de RPG anos 80 com cores vibrantes e cartas animadas.

---

## Como Executar

1. Clone o repositório:  

   ```bash

   git clone <URL_DO_REPOSITORIO> https://github.com/digitalinnovationone/js-yugioh-assets.git
