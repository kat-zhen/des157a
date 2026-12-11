(function () {
    "use strict";
    console.log("reading js");

    // selects the html elements
    const score1 = document.querySelector("#score1");
    const score2 = document.querySelector("#score2");
    const turn = document.querySelector("#turn");
    const turnScore = document.querySelector("#turnScore");
    const dice1 = document.querySelector("#dice1");
    const dice2 = document.querySelector("#dice2");
    const rollTotal = document.querySelector("#rollTotal");
    const message = document.querySelector("#message");

    const player1 = document.querySelector("#player1");
    const player2 = document.querySelector("#player2");

    const rollButton = document.querySelector("#roll");
    const passButton = document.querySelector("#pass");
    const newGameButton = document.querySelector("#newGame");

    const rollSound = document.querySelector("#rollSound");
    const turnSound = document.querySelector("#turnSound");
    const winSound = document.querySelector("#winSound");

    // stores the game info
    let scores = [0, 0];
    let currentPlayer = 0;
    let pointsThisTurn = 0;
    let gameOver = false;

    // plays sound
    function playSound(sound) {
        sound.currentTime = 0;
        sound.play().catch(function () {});
    }

    // updates dice img
    function showDice(firstRoll, secondRoll) {
        dice1.src = "images/dice" + firstRoll + ".png";
        dice2.src = "images/dice" + secondRoll + ".png";

        dice1.alt = "first dice showing " + firstRoll;
        dice2.alt = "second dice showing " + secondRoll;
    }

    // updates score + current player 
    function updateDisplay() {
        score1.textContent = scores[0];
        score2.textContent = scores[1];
        turnScore.textContent = pointsThisTurn;

        turn.textContent = "Player " + (currentPlayer + 1) + "'s Turn";

        player1.classList.remove("active");
        player2.classList.remove("active");

        if (currentPlayer === 0) {
            player1.classList.add("active");
        } else {
            player2.classList.add("active");
        }

        document.querySelector("#status1").textContent = 
        currentPlayer === 0 ? "Your turn!" : "Waiting...";

        document.querySelector("#status1").className = 
        currentPlayer === 0 ? "yourturn" : "";

        document.querySelector("#status2").textContent = 
        currentPlayer === 1 ? "Your turn!" : "Waiting...";

        document.querySelector("#status2").className = 
        currentPlayer === 1 ? "yourturn" : "";

        rollButton.disabled = gameOver;
        passButton.disabled = gameOver || pointsThisTurn === 0;
        }


        // switches to other player
        function switchPlayer() {
            currentPlayer = 1 - currentPlayer;
            pointsThisTurn = 0;
            playSound(turnSound);
            updateDisplay();
        }

        // checks if a player won
        function checkWinner() {
            if (scores[currentPlayer] >= 30) {
                gameOver = true;
                turn.textContent = "Player " + (currentPlayer + 1) + " Wins!";
                message.textContent = "Congratulations! You won!";
                playSound(winSound);

                rollButton.disabled = true;
                passButton.disabled = true;

                return true;
            }

            return false;
        }

        // rolls both dice
        function rollDice() {
            if (gameOver) {
                return;
            }

            const firstRoll = Math.floor(Math.random() * 6) + 1;
            const secondRoll = Math.floor(Math.random() * 6) + 1;
            const total = firstRoll + secondRoll;

            showDice(firstRoll, secondRoll);
            rollTotal.textContent = total;
            playSound(rollSound);

        // snake eyes: resets player's total score
            if (firstRoll === 1 && secondRoll === 1) {
                scores[currentPlayer] = 0;
                pointsThisTurn = 0;
                message.textContent = "Snake eyes! Your score has dropped to zero! :(";
                updateDisplay();
                switchPlayer();
            }

            // one dice is a 1: lose turn points
            else if (firstRoll === 1 || secondRoll === 1) {
                pointsThisTurn = 0;
                message.textContent = "You rolled a 1! Your turn is over :(";
                updateDisplay();
                switchPlayer();
            }

            // neither dice is a 1: add points
            else {
                pointsThisTurn += total;
                message.textContent = "You rolled " + total + " points! Roll again or end your turn";
                updateDisplay();
            }
        }

        // collects points and switches players
        function passTurn() {
            if (gameOver || pointsThisTurn === 0) {
                return;
            }

            scores[currentPlayer] += pointsThisTurn;
            pointsThisTurn = 0;

            updateDisplay();

            if (!checkWinner()) {
                message.textContent = "Turn ended! Next player's turn";
                switchPlayer();

            }
        }

        // starts a new game
        function newGame() {
            scores = [0, 0];
            currentPlayer = 0;
            pointsThisTurn = 0;
            gameOver = false;

            showDice(1, 1);
            rollTotal.textContent = "-";
            message.textContent = 'Press "Roll Dice" to begin!';

            updateDisplay();
        }

        // button event listeners
        rollButton.addEventListener("click", rollDice);
        passButton.addEventListener("click", passTurn);
        newGameButton.addEventListener("click", newGame);

        // begins new game
        newGame();

    }());