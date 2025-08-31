/* ========== Jogo de Cartas ========== */

// Deck de cartas
const cartas = [
    { nome: "Dragão Branco", ataque: 3000, defesa: 2500, imagem: "src/assets/rpg/dragon.png" },
    { nome: "Mago Negro", ataque: 2500, defesa: 2100, imagem: "src/assets/rpg/magician.png" },
    { nome: "Exodia", ataque: Infinity, defesa: Infinity, imagem: "src/assets/rpg/exodia.png" }
];

// DOM Cartas
const cartaJogadorDiv = document.getElementById("carta-jogador");
const cartaInimigoDiv = document.getElementById("carta-inimigo");
const btnAtaque = document.getElementById("btn-ataque");
const btnDefesa = document.getElementById("btn-defesa");
const placarJogador = document.getElementById("placar-jogador");
const placarInimigo = document.getElementById("placar-inimigo");

// Placar Cartas
let pontosJogador = 0;
let pontosInimigo = 0;

// Sons
const somInvocar = new Audio("src/assets/audios/egyptian_duel.mp3");
const somVitoria = new Audio("src/assets/audios/win.wav");
const somDerrota = new Audio("src/assets/audios/lose.wav");

// Funções Cartas
function sortearCarta() {
    return cartas[Math.floor(Math.random() * cartas.length)];
}

// Exibe carta inicialmente com verso
function exibirCarta(carta, div) {
    div.innerHTML = `
        <div class="card-inner">
            <div class="card-front">
                <img src="${carta.imagem}" alt="${carta.nome}" style="width:100%; height:100%; border-radius:10px;">
            </div>
            <div class="card-back">
                <img src="src/assets/rpg/card-back.png" alt="Verso da Carta" style="width:100%; height:100%; border-radius:10px;">
            </div>
        </div>
    `;
}

// Atualiza placar
function atualizarPlacar() {
    placarJogador.textContent = `Você: ${pontosJogador}`;
    placarInimigo.textContent = `Inimigo: ${pontosInimigo}`;
}

// Função principal de jogo
function jogar(tipo) {
    const cartaJogador = sortearCarta();
    const cartaInimigo = sortearCarta();

    // Exibe cartas com verso
    exibirCarta(cartaJogador, cartaJogadorDiv);
    exibirCarta(cartaInimigo, cartaInimigoDiv);

    const cartaJogadorDivInner = cartaJogadorDiv.querySelector(".card-inner");
    const cartaInimigoDivInner = cartaInimigoDiv.querySelector(".card-inner");

    // Toca som de invocação
    somInvocar.play();

    // Delay antes de virar as cartas
    setTimeout(() => {
        cartaJogadorDivInner.classList.add("flipped");
        cartaInimigoDivInner.classList.add("flipped");

        let valorJogador = tipo === "ataque" ? cartaJogador.ataque : cartaJogador.defesa;
        let valorInimigo = tipo === "ataque" ? cartaInimigo.ataque : cartaInimigo.defesa;

        if (valorJogador > valorInimigo) {
            alert("Você venceu esta rodada!");
            pontosJogador++;
            somVitoria.play();
        } else if (valorJogador < valorInimigo) {
            alert("Você perdeu esta rodada!");
            pontosInimigo++;
            somDerrota.play();
        } else {
            alert("Empate!");
        }

        atualizarPlacar();
    }, 500);
}

// Event listeners cartas
btnAtaque.addEventListener("click", () => jogar("ataque"));
btnDefesa.addEventListener("click", () => jogar("defesa"));

// Mostra cartas iniciais com verso
window.addEventListener("load", () => {
    exibirCarta(sortearCarta(), cartaJogadorDiv);
    exibirCarta(sortearCarta(), cartaInimigoDiv);
});


/* ========== Mini-Jogo Jokenpô ========== */

// DOM Jokenpô
const botoesJP = document.querySelectorAll(".jp-btn");
const escolhaJogadorP = document.getElementById("escolha-jogador");
const escolhaInimigoP = document.getElementById("escolha-inimigo");
const resultadoJP = document.getElementById("resultado-jp");
const placarJP = document.getElementById("placar-jp");

// Placar Jokenpô
let pontosJogadorJP = 0;
let pontosInimigoJP = 0;

// Função Jokenpô
function jogarJokenpo(escolhaJogador) {
    const opcoes = ["pedra", "papel", "tesoura"];
    const escolhaInimigo = opcoes[Math.floor(Math.random() * opcoes.length)];

    escolhaJogadorP.textContent = escolhaJogador;
    escolhaInimigoP.textContent = escolhaInimigo;

    let resultado = "";

    if (escolhaJogador === escolhaInimigo) {
        resultado = "Empate!";
    } else if (
        (escolhaJogador === "pedra" && escolhaInimigo === "tesoura") ||
        (escolhaJogador === "papel" && escolhaInimigo === "pedra") ||
        (escolhaJogador === "tesoura" && escolhaInimigo === "papel")
    ) {
        resultado = "Você venceu!";
        pontosJogadorJP++;
    } else {
        resultado = "Você perdeu!";
        pontosInimigoJP++;
    }

    resultadoJP.textContent = resultado;
    placarJP.textContent = `Você: ${pontosJogadorJP} | Inimigo: ${pontosInimigoJP}`;
}

// Event listeners Jokenpô
botoesJP.forEach(botao => {
    botao.addEventListener("click", () => {
        const escolha = botao.getAttribute("data-escolha");
        jogarJokenpo(escolha);
    });
});
