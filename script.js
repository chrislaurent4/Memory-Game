function createCard(cardUrl) {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.value = cardUrl;

    const cardContent = document.createElement('img');
    cardContent.classList.add('card-content');
    cardContent.src = cardUrl;

    card.appendChild(cardContent);
    card.addEventListener('click', onCardClick);
    return card;
}

const gameBoard = document.getElementById('game-board');
let selectedCards = [];
let moves = 0;
const movesDisplay = document.getElementById('moves');
let seconds = 0;
let timerInterval = null;
let comparisonTimeout = null;
let startTime = null;
const timerDisplay = document.getElementById('timer');
const victoryDialog = document.getElementById('victory-dialog');
const finalMoves = document.getElementById('final-moves');
const finalTime = document.getElementById('final-time');
const playAgainBtn = document.getElementById('play-again-btn');

// Gestion du meilleur score
const bestScoreDisplay = document.getElementById('best-score');

let bestScore = null;

try {
    const savedScore = Number(localStorage.getItem('okinawaBestScore'));

    if (Number.isInteger(savedScore) && savedScore >= 8) {
        bestScore = savedScore;
        bestScoreDisplay.textContent = bestScore;
    }
} catch (error) {
    console.warn("Stockage local indisponible.");
}

function updateBestScore() {

    if (bestScore === null || moves < bestScore) {

        bestScore = moves;

        bestScoreDisplay.textContent = bestScore;

        try {
            localStorage.setItem('okinawaBestScore', String(bestScore));
        } catch (error) {
            console.warn("Impossible de sauvegarder le score.");
        }
    }
}
function startTimer() {
    startTime = Date.now();

    timerInterval = setInterval(() => {
        seconds = Math.floor((Date.now() - startTime) / 1000);

        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        timerDisplay.textContent =
            String(minutes).padStart(2, '0') + ':' +
            String(remainingSeconds).padStart(2, '0');

    }, 1000);
}

// Photographies d'Okinawa
const cards = [
    'images/hibiscus.webp',
    'images/kouri-bridge.webp',
    'images/miyakojima.webp',
    'images/sanshin.webp',
    'images/shisa.webp',
    'images/shuri.webp',
    'images/tropical-fish.webp',
    'images/whale-shark.webp'
];

function duplicateArray(arraySimple) {
    let arrayDouble = [];

    arrayDouble.push(...arraySimple);
    arrayDouble.push(...arraySimple);

    return arrayDouble;
}

let allCards = duplicateArray(cards);

function shuffleArray(arrayToShuffle) {
    const arrayShuffled = arrayToShuffle.sort(() => 0.5 - Math.random());
    return arrayShuffled;
}
allCards = shuffleArray(allCards);
allCards.forEach(card => {
    const cardHtml = createCard(card);
    gameBoard.appendChild(cardHtml);
});

function onCardClick(e) {
    const card = e.currentTarget;
    if (selectedCards.length >= 2 || card.classList.contains('flip')) {
        return;
    }
    if (timerInterval === null) {
        startTimer();
    }

    card.classList.add('flip');
    selectedCards.push(card);
    if (selectedCards.length === 2) {
        moves++;
        movesDisplay.textContent = moves;
        comparisonTimeout = setTimeout(() => {
            if (selectedCards[0].dataset.value === selectedCards[1].dataset.value) {
                selectedCards[0].classList.add('matched');
                selectedCards[1].classList.add('matched');
                selectedCards[0].removeEventListener('click', onCardClick);
                selectedCards[1].removeEventListener('click', onCardClick);
                const allCardsNotMatched = document.querySelectorAll('.card:not(.matched)');
                if (allCardsNotMatched.length === 0) {
                    clearInterval(timerInterval);
                    timerInterval = null;
                    finalMoves.textContent = `Nombre de coups : ${moves}`;
                    finalTime.textContent = `Temps réalisé : ${timerDisplay.textContent}`;
                    updateBestScore();
                    victoryDialog.showModal();
                }
            }
            else {
                selectedCards[0].classList.remove('flip');
                selectedCards[1].classList.remove('flip');
            }
            selectedCards = [];
        }, 1000);
    }
}
// Redémarrer une partie
function restartGame() {

    // Arrêter le chronomètre et la comparaison
    clearInterval(timerInterval);
    clearTimeout(comparisonTimeout);

    // Réinitialiser les variables
    timerInterval = null;
    comparisonTimeout = null;
    startTime = null;
    seconds = 0;
    moves = 0;
    selectedCards = [];

    // Réinitialiser les compteurs
    movesDisplay.textContent = '0';
    timerDisplay.textContent = '00:00';

    // Vider le plateau
    gameBoard.replaceChildren();

    // Mélanger les cartes
    allCards = shuffleArray(duplicateArray(cards));

    // Recréer le plateau
    allCards.forEach(card => {
        const cardHtml = createCard(card);
        gameBoard.appendChild(cardHtml);
    });
}

// Activer le bouton Rejouer
document.getElementById('restart-btn')
    .addEventListener('click', restartGame);
// Relancer le jeu depuis la fenêtre de victoire
playAgainBtn.addEventListener('click', () => {
    victoryDialog.close();
    restartGame();
}); 
