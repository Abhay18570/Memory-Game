const emojis = ["😊","😊","😂","😂","😉","😉","🎨","🎨","🍗","🍗","🍟","🍟","🌛","🌛","🌞","🌞"];
var shuf_emojis = emojis.sort(() => (Math.random() > 0.5) ? 1 : -1);
let firstClick = false;
let stopwatchInterval;
let seconds = 0, minutes = 0;

function startStopwatch() {
    stopwatchInterval = setInterval(function() {
        seconds++;
        if (seconds === 60) {
            minutes++;
            seconds = 0;
        }
        document.getElementById('stopwatch').innerText = `Time: ${minutes < 10 ? '0' + minutes : minutes}:${seconds < 10 ? '0' + seconds : seconds}`;
    }, 1000);
}

function stopStopwatch() {
    clearInterval(stopwatchInterval);
}

for (var i = 0; i < emojis.length; i++) {
    let card = document.createElement('div');
    card.className = 'card';

    let cardInner = document.createElement('div');
    cardInner.className = 'card-inner';

    let cardFront = document.createElement('div');
    cardFront.className = 'card-front';
    cardFront.innerHTML = '?';

    let cardBack = document.createElement('div');
    cardBack.className = 'card-back';
    cardBack.innerHTML = shuf_emojis[i];

    cardInner.appendChild(cardFront);
    cardInner.appendChild(cardBack);
    card.appendChild(cardInner);

    card.onclick = function () {
        if (this.classList.contains('flipped') || this.classList.contains('matched')) {
            return; // Prevent clicking already flipped or matched cards
        }
        if (document.querySelectorAll('.card.flipped').length < 2) {
            if (!firstClick) {
                firstClick = true;
                startStopwatch();
            }
            this.classList.add('flipped');
            checkForMatch();
        }
    }

    document.querySelector('.game').appendChild(card);
}

function checkForMatch() {
    const flippedCards = document.querySelectorAll('.card.flipped');

    if (flippedCards.length === 2) {
        setTimeout(function () {
            const card1 = flippedCards[0];
            const card2 = flippedCards[1];
            const emoji1 = card1.querySelector('.card-back').innerHTML;
            const emoji2 = card2.querySelector('.card-back').innerHTML;

            if (emoji1 === emoji2) {
                card1.classList.add('matched');
                card2.classList.add('matched');
                card1.classList.remove('flipped');
                card2.classList.remove('flipped');
            } else {
                card1.classList.remove('flipped');
                card2.classList.remove('flipped');
            }

            if (document.querySelectorAll('.card.matched').length === emojis.length) {
                stopStopwatch();
                alert('Congratulations, You WIN!');
            }
        }, 600); // Match the transition duration
    }
}

function resetGame() {
    // Stop the stopwatch
    stopStopwatch();
    
    // Reset timer variables
    seconds = 0;
    minutes = 0;
    firstClick = false;
    document.getElementById('stopwatch').innerText = 'Time: 00:00';
    
    // Clear the game board
    const gameDiv = document.querySelector('.game');
    gameDiv.innerHTML = '';
    
    // Reshuffle emojis
    shuf_emojis = emojis.sort(() => (Math.random() > 0.5) ? 1 : -1);
    
    // Recreate all cards
    for (var i = 0; i < emojis.length; i++) {
        let card = document.createElement('div');
        card.className = 'card';

        let cardInner = document.createElement('div');
        cardInner.className = 'card-inner';

        let cardFront = document.createElement('div');
        cardFront.className = 'card-front';
        cardFront.innerHTML = '?';

        let cardBack = document.createElement('div');
        cardBack.className = 'card-back';
        cardBack.innerHTML = shuf_emojis[i];

        cardInner.appendChild(cardFront);
        cardInner.appendChild(cardBack);
        card.appendChild(cardInner);

        card.onclick = function () {
            if (this.classList.contains('flipped') || this.classList.contains('matched')) {
                return; // Prevent clicking already flipped or matched cards
            }
            if (document.querySelectorAll('.card.flipped').length < 2) {
                if (!firstClick) {
                    firstClick = true;
                    startStopwatch();
                }
                this.classList.add('flipped');
                checkForMatch();
            }
        }

        gameDiv.appendChild(card);
    }
}