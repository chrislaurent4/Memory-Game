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
const cards = [
    'https://picsum.photos/id/237/100/100',
    'https://picsum.photos/id/238/100/100',
    'https://picsum.photos/id/239/100/100',
    'https://picsum.photos/id/240/100/100',
    'https://picsum.photos/id/241/100/100',
    'https://picsum.photos/id/242/100/100',
    'https://picsum.photos/id/243/100/100',
    'https://picsum.photos/id/244/100/100'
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
    card.classList.add('flip');
    selectedCards.push(card);
    if (selectedCards.length === 2) {
        setTimeout(() => {
            if (selectedCards[0].dataset.value === selectedCards[1].dataset.value) {
                selectedCards[0].classList.add('matched');
                selectedCards[1].classList.add('matched');
                selectedCards[0].removeEventListener('click', onCardClick);
                selectedCards[1].removeEventListener('click', onCardClick);
                const allCardsNotMatched = document.querySelectorAll('.card:not(.matched)');
                if (allCardsNotMatched.length === 0) {
                    alert("Bravo, vous avez gagné !");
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