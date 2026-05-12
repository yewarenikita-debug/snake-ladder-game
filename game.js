const BOARD_SIZE = 100;
const SNAKE_LADDER_RULES = {
    16: 6,
    46: 25,
    49: 11,
    56: 53,
    62: 18,
    87: 24,
    93: 73,
    95: 75,
    98: 79,
    2: 38,
    7: 14,
    8: 31,
    21: 42,
    28: 84,
    36: 44,
    51: 67,
    72: 91,
    78: 98,
    84: 94,
    89: 68
};

let player1Pos = 0;
let player2Pos = 0;
let currentPlayer = 1;
let gameOver = false;

function initializeBoard() {
    const board = document.getElementById('board');
    board.innerHTML = '';
    
    for (let i = BOARD_SIZE; i >= 1; i--) {
        const tile = document.createElement('div');
        tile.className = 'tile';
        tile.textContent = i;
        
        if (SNAKE_LADDER_RULES[i]) {
            if (SNAKE_LADDER_RULES[i] < i) {
                tile.classList.add('snake');
                tile.title = `🐍 Snake to ${SNAKE_LADDER_RULES[i]}`;
            } else {
                tile.classList.add('ladder');
                tile.title = `🪜 Ladder to ${SNAKE_LADDER_RULES[i]}`;
            }
        }
        
        board.appendChild(tile);
    }
    
    updateBoardDisplay();
}

function updateBoardDisplay() {
    document.getElementById('player1-pos').textContent = player1Pos;
    document.getElementById('player2-pos').textContent = player2Pos;
    
    const tiles = document.querySelectorAll('.tile');
    tiles.forEach(tile => {
        const tileNumber = parseInt(tile.textContent);
        
        tile.querySelectorAll('.player').forEach(p => p.remove());
        
        if (player1Pos === tileNumber && player1Pos > 0) {
            const playerDiv = document.createElement('div');
            playerDiv.className = 'player player-1';
            playerDiv.textContent = '1';
            tile.appendChild(playerDiv);
        }
        
        if (player2Pos === tileNumber && player2Pos > 0) {
            const playerDiv = document.createElement('div');
            playerDiv.className = 'player player-2';
            playerDiv.textContent = '2';
            tile.appendChild(playerDiv);
        }
    });
}

function rollDice(player) {
    if (gameOver) {
        showMessage('Game Over! Click Reset to play again.');
        return;
    }
    
    if (currentPlayer !== player) {
        showMessage(`It's Player ${currentPlayer}'s turn!`);
        return;
    }
    
    const diceValue = Math.floor(Math.random() * 6) + 1;
    document.getElementById('last-roll').textContent = diceValue;
    
    let newPosition;
    if (player === 1) {
        newPosition = Math.min(player1Pos + diceValue, BOARD_SIZE);
        player1Pos = SNAKE_LADDER_RULES[newPosition] || newPosition;
        showMessage(`Player 1 rolled ${diceValue}. Moved to position ${player1Pos}`);
    } else {
        newPosition = Math.min(player2Pos + diceValue, BOARD_SIZE);
        player2Pos = SNAKE_LADDER_RULES[newPosition] || newPosition;
        showMessage(`Player 2 rolled ${diceValue}. Moved to position ${player2Pos}`);
    }
    
    updateBoardDisplay();
    
    if (player1Pos === BOARD_SIZE) {
        gameOver = true;
        showMessage('🎉 Player 1 wins! Congratulations!');
        return;
    }
    
    if (player2Pos === BOARD_SIZE) {
        gameOver = true;
        showMessage('🎉 Player 2 wins! Congratulations!');
        return;
    }
    
    currentPlayer = currentPlayer === 1 ? 2 : 1;
    updateButtonState();
}

function updateButtonState() {
    document.getElementById('roll-btn-1').disabled = currentPlayer !== 1 || gameOver;
    document.getElementById('roll-btn-2').disabled = currentPlayer !== 2 || gameOver;
}

function showMessage(msg) {
    document.getElementById('message').textContent = msg;
}

function resetGame() {
    player1Pos = 0;
    player2Pos = 0;
    currentPlayer = 1;
    gameOver = false;
    document.getElementById('last-roll').textContent = '0';
    showMessage('Game Reset! Player 1 starts. Good Luck!');
    updateBoardDisplay();
    updateButtonState();
}

document.addEventListener('DOMContentLoaded', () => {
    initializeBoard();
    updateButtonState();
});