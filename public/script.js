// Game State
let gameState = {
  gameId: null,
  playerId: null,
  playerName: null,
  card: null,
  marked: null,
  drawnNumbers: []
};

// DOM Elements
const joinScreen = document.getElementById('joinScreen');
const gameScreen = document.getElementById('gameScreen');
const playerNameInput = document.getElementById('playerName');
const gameIdInput = document.getElementById('gameIdInput');
const currentGameId = document.getElementById('currentGameId');
const currentPlayerName = document.getElementById('currentPlayerName');
const bingoGrid = document.getElementById('bingoGrid');
const bingoMessage = document.getElementById('bingoMessage');
const allNumbersContainer = document.getElementById('allNumbers');
const lastNumber = document.getElementById('lastNumber');

// API Base URL
const API_URL = window.location.origin;

// Utility functions
function sanitizeInput(input) {
  return input.trim().replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function validateGameId(id) {
  return /^[a-z0-9]{9}$/.test(id);
}

// Screen management
function showGameScreen() {
  joinScreen.classList.remove('active');
  gameScreen.classList.add('active');
}

function showJoinScreen() {
  gameScreen.classList.remove('active');
  joinScreen.classList.add('active');
}

// Game functions
async function createNewGame() {
  const playerName = sanitizeInput(playerNameInput.value);

  if (!playerName) {
    alert('プレイヤー名を入力してください');
    return;
  }

  try {
    const response = await fetch(`${API_URL}/api/games`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });

    if (!response.ok) {
      throw new Error('Failed to create game');
    }

    const data = await response.json();
    await joinGame(data.gameId, playerName);
  } catch (error) {
    console.error('Error creating game:', error);
    alert('ゲーム作成に失敗しました');
  }
}

async function joinExistingGame() {
  const gameId = gameIdInput.value.trim();
  const playerName = sanitizeInput(playerNameInput.value);

  if (!playerName) {
    alert('プレイヤー名を入力してください');
    return;
  }

  if (!gameId) {
    alert('ゲームIDを入力してください');
    return;
  }

  if (!validateGameId(gameId)) {
    alert('ゲームIDが無効です');
    return;
  }

  await joinGame(gameId, playerName);
}

async function joinGame(gameId, playerName) {
  try {
    // ゲームが存在するか確認
    const gameResponse = await fetch(`${API_URL}/api/games/${gameId}`);
    if (!gameResponse.ok) {
      throw new Error('Game not found');
    }

    // プレイヤーを追加
    const playerResponse = await fetch(`${API_URL}/api/games/${gameId}/players`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ playerName })
    });

    if (!playerResponse.ok) {
      throw new Error('Failed to join game');
    }

    const playerData = await playerResponse.json();

    gameState.gameId = gameId;
    gameState.playerId = playerData.playerId;
    gameState.playerName = playerName;
    gameState.card = playerData.card;
    gameState.marked = Array(5).fill(null).map(() => Array(5).fill(false));

    // フリースペースを初期マーク
    gameState.marked[2][2] = true;

    // ゲーム画面を表示
    currentGameId.textContent = gameId;
    currentPlayerName.textContent = playerName;
    renderBingoCard();
    showGameScreen();

    // 定期的にゲーム状態をポーリング
    startGamePolling();
  } catch (error) {
    console.error('Error joining game:', error);
    alert('ゲーム参加に失敗しました');
  }
}

function renderBingoCard() {
  bingoGrid.innerHTML = '';

  for (let col = 0; col < 5; col++) {
    for (let row = 0; row < 5; row++) {
      const cell = document.createElement('div');
      cell.className = 'bingo-cell';

      const value = gameState.card[col][row];

      if (value === 'FREE') {
        cell.classList.add('free');
        cell.textContent = 'FREE';
      } else {
        cell.textContent = value;
        if (gameState.marked[row][col]) {
          cell.classList.add('marked');
        }
        cell.addEventListener('click', () => toggleMark(row, col));
      }

      bingoGrid.appendChild(cell);
    }
  }
}

async function toggleMark(row, col) {
  if (row === 2 && col === 2) return; // フリースペース

  try {
    const response = await fetch(
      `${API_URL}/api/games/${gameState.gameId}/players/${gameState.playerId}/mark`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ row, col })
      }
    );

    if (!response.ok) {
      throw new Error('Failed to mark');
    }

    const data = await response.json();
    gameState.marked[row][col] = data.marked;
    renderBingoCard();

    // BINGO をチェック
    checkBingo();
  } catch (error) {
    console.error('Error marking:', error);
  }
}

async function drawNumber() {
  try {
    const response = await fetch(`${API_URL}/api/games/${gameState.gameId}/draw`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });

    if (!response.ok) {
      const errorData = await response.json();
      alert(errorData.error || '番号を引く際にエラーが発生しました');
      return;
    }

    const data = await response.json();
    gameState.drawnNumbers.push(data.drawnNumber);
    updateDrawnNumbers();
    autoMarkIfMatches(data.drawnNumber);
  } catch (error) {
    console.error('Error drawing number:', error);
    alert('番号を引く際にエラーが発生しました');
  }
}

function autoMarkIfMatches(number) {
  for (let col = 0; col < 5; col++) {
    for (let row = 0; row < 5; row++) {
      if (gameState.card[col][row] === number && !gameState.marked[row][col]) {
        gameState.marked[row][col] = true;
      }
    }
  }
  renderBingoCard();
}

function updateDrawnNumbers() {
  const lastNum = gameState.drawnNumbers[gameState.drawnNumbers.length - 1];
  lastNumber.textContent = lastNum;

  allNumbersContainer.innerHTML = '';
  gameState.drawnNumbers.forEach(num => {
    const tag = document.createElement('div');
    tag.className = 'number-tag';
    tag.textContent = num;
    allNumbersContainer.appendChild(tag);
  });
}

async function checkBingo() {
  try {
    const response = await fetch(
      `${API_URL}/api/games/${gameState.gameId}/players/${gameState.playerId}/check-bingo`
    );

    if (!response.ok) {
      throw new Error('Failed to check bingo');
    }

    const data = await response.json();
    if (data.bingo) {
      bingoMessage.classList.remove('hidden');
      document.querySelector('.controls button').disabled = true;
    }
  } catch (error) {
    console.error('Error checking bingo:', error);
  }
}

async function resetGame() {
  if (confirm('ゲームをリセットしますか？')) {
    gameState.marked = Array(5).fill(null).map(() => Array(5).fill(false));
    gameState.marked[2][2] = true;
    gameState.drawnNumbers = [];
    bingoMessage.classList.add('hidden');
    document.querySelector('.controls button').disabled = false;
    renderBingoCard();
    updateDrawnNumbers();
  }
}

async function leaveGame() {
  if (confirm('ゲームを終了しますか？')) {
    try {
      await fetch(`${API_URL}/api/games/${gameState.gameId}`, {
        method: 'DELETE'
      });
    } catch (error) {
      console.error('Error leaving game:', error);
    }

    gameState = {
      gameId: null,
      playerId: null,
      playerName: null,
      card: null,
      marked: null,
      drawnNumbers: []
    };

    playerNameInput.value = '';
    gameIdInput.value = '';
    showJoinScreen();
  }
}

function startGamePolling() {
  // ゲーム状態を定期的に同期（他のプレイヤーの変更を反映）
  const interval = setInterval(async () => {
    if (!gameState.gameId) {
      clearInterval(interval);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/games/${gameState.gameId}`);
      if (!response.ok) {
        clearInterval(interval);
        return;
      }

      const data = await response.json();
      if (JSON.stringify(gameState.drawnNumbers) !== JSON.stringify(data.drawnNumbers)) {
        gameState.drawnNumbers = data.drawnNumbers;
        updateDrawnNumbers();
      }
    } catch (error) {
      console.error('Error polling game state:', error);
    }
  }, 1000);
}

// Prevent XSS by escaping input on display
function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  console.log('BINGO Game initialized');
});
