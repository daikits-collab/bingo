const express = require('express');
const path = require('path');
const helmet = require('helmet');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: false,
  methods: ['GET', 'POST', 'DELETE'],
  allowedHeaders: ['Content-Type']
}));

// Middleware
app.use(express.json({ limit: '10kb' }));
app.use(express.static(path.join(__dirname, 'public')));

// Rate limiting (簡易版)
const requestCounts = new Map();
const RATE_LIMIT = 100; // リクエスト数
const RATE_LIMIT_WINDOW = 60000; // 1分間

function checkRateLimit(ip) {
  const now = Date.now();
  if (!requestCounts.has(ip)) {
    requestCounts.set(ip, []);
  }

  const counts = requestCounts.get(ip).filter(time => now - time < RATE_LIMIT_WINDOW);
  requestCounts.set(ip, counts);

  if (counts.length >= RATE_LIMIT) {
    return false;
  }

  counts.push(now);
  return true;
}

app.use((req, res, next) => {
  const ip = req.ip || req.connection.remoteAddress;
  if (!checkRateLimit(ip)) {
    return res.status(429).json({ error: 'Too many requests' });
  }
  next();
});

// Game state
const games = new Map();

// Utility functions
function generateGameId() {
  return Math.random().toString(36).substr(2, 9);
}

function generateBingoCard() {
  const card = [];

  for (let col = 0; col < 5; col++) {
    const min = col * 15 + 1;
    const max = min + 14;
    const nums = [];

    while (nums.length < 5) {
      const num = Math.floor(Math.random() * (max - min + 1)) + min;
      if (!nums.includes(num)) {
        nums.push(num);
      }
    }

    card[col] = nums;
  }

  // フリースペース（中央）
  card[2][2] = 'FREE';

  return card;
}

function validateGameId(gameId) {
  return /^[a-z0-9]{9}$/.test(gameId);
}

// API Routes

// ゲーム作成
app.post('/api/games', (req, res) => {
  const gameId = generateGameId();
  const game = {
    id: gameId,
    createdAt: Date.now(),
    players: new Map(),
    drawnNumbers: [],
    gameState: 'waiting' // waiting, playing, finished
  };

  games.set(gameId, game);

  res.json({ gameId });
});

// ゲーム情報取得
app.get('/api/games/:gameId', (req, res) => {
  const { gameId } = req.params;

  if (!validateGameId(gameId)) {
    return res.status(400).json({ error: 'Invalid game ID' });
  }

  const game = games.get(gameId);
  if (!game) {
    return res.status(404).json({ error: 'Game not found' });
  }

  res.json({
    id: game.id,
    gameState: game.gameState,
    drawnNumbers: game.drawnNumbers,
    playerCount: game.players.size
  });
});

// プレイヤー参加
app.post('/api/games/:gameId/players', (req, res) => {
  const { gameId } = req.params;
  const { playerName } = req.body;

  if (!validateGameId(gameId)) {
    return res.status(400).json({ error: 'Invalid game ID' });
  }

  if (!playerName || typeof playerName !== 'string' || playerName.length > 50) {
    return res.status(400).json({ error: 'Invalid player name' });
  }

  const game = games.get(gameId);
  if (!game) {
    return res.status(404).json({ error: 'Game not found' });
  }

  const playerId = generateGameId();
  const card = generateBingoCard();

  game.players.set(playerId, {
    name: playerName,
    card: card,
    marked: Array(5).fill(null).map(() => Array(5).fill(false)),
    joinedAt: Date.now()
  });

  res.json({ playerId, card });
});

// 番号を引く
app.post('/api/games/:gameId/draw', (req, res) => {
  const { gameId } = req.params;

  if (!validateGameId(gameId)) {
    return res.status(400).json({ error: 'Invalid game ID' });
  }

  const game = games.get(gameId);
  if (!game) {
    return res.status(404).json({ error: 'Game not found' });
  }

  if (game.drawnNumbers.length >= 75) {
    return res.status(400).json({ error: 'All numbers already drawn' });
  }

  let num;
  do {
    num = Math.floor(Math.random() * 75) + 1;
  } while (game.drawnNumbers.includes(num));

  game.drawnNumbers.push(num);
  game.gameState = 'playing';

  res.json({ drawnNumber: num });
});

// マーク更新
app.post('/api/games/:gameId/players/:playerId/mark', (req, res) => {
  const { gameId, playerId } = req.params;
  const { row, col } = req.body;

  if (!validateGameId(gameId) || !validateGameId(playerId)) {
    return res.status(400).json({ error: 'Invalid ID' });
  }

  if (typeof row !== 'number' || typeof col !== 'number' || row < 0 || row > 4 || col < 0 || col > 4) {
    return res.status(400).json({ error: 'Invalid row or col' });
  }

  const game = games.get(gameId);
  if (!game) {
    return res.status(404).json({ error: 'Game not found' });
  }

  const player = game.players.get(playerId);
  if (!player) {
    return res.status(404).json({ error: 'Player not found' });
  }

  // フリースペースはマーク固定
  if (row === 2 && col === 2) {
    player.marked[row][col] = true;
    return res.json({ success: true, marked: true });
  }

  player.marked[row][col] = !player.marked[row][col];

  res.json({ success: true, marked: player.marked[row][col] });
});

// BINGO チェック
app.get('/api/games/:gameId/players/:playerId/check-bingo', (req, res) => {
  const { gameId, playerId } = req.params;

  if (!validateGameId(gameId) || !validateGameId(playerId)) {
    return res.status(400).json({ error: 'Invalid ID' });
  }

  const game = games.get(gameId);
  if (!game) {
    return res.status(404).json({ error: 'Game not found' });
  }

  const player = game.players.get(playerId);
  if (!player) {
    return res.status(404).json({ error: 'Player not found' });
  }

  const marked = player.marked;
  let bingo = false;

  // 行をチェック
  for (let row = 0; row < 5; row++) {
    if (marked[row].every(m => m)) {
      bingo = true;
      break;
    }
  }

  // 列をチェック
  if (!bingo) {
    for (let col = 0; col < 5; col++) {
      if (marked.every(row => row[col])) {
        bingo = true;
        break;
      }
    }
  }

  // 斜めをチェック
  if (!bingo) {
    if (marked[0][0] && marked[1][1] && marked[2][2] && marked[3][3] && marked[4][4]) {
      bingo = true;
    }
  }

  if (!bingo) {
    if (marked[0][4] && marked[1][3] && marked[2][2] && marked[3][1] && marked[4][0]) {
      bingo = true;
    }
  }

  if (bingo) {
    game.gameState = 'finished';
  }

  res.json({ bingo });
});

// ゲーム削除（クリーンアップ）
app.delete('/api/games/:gameId', (req, res) => {
  const { gameId } = req.params;

  if (!validateGameId(gameId)) {
    return res.status(400).json({ error: 'Invalid game ID' });
  }

  games.delete(gameId);
  res.json({ success: true });
});

// エラーハンドリング
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`BINGO server running on http://localhost:${PORT}`);
});
