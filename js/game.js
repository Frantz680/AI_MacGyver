// ── Game state ─────────────────────────────────────────────────────────────
let gameState = 'menu';   // 'menu' | 'playing' | 'win' | 'lose'
let level     = 'easy';
let map       = [];
let hero      = { row: 0, col: 0, n: false, e: false, p: false };

// ── Map helpers ────────────────────────────────────────────────────────────
function buildMap(lvl) {
  return MAZES[lvl].map(row => row.split(''));
}

function placeItems(grid) {
  for (const tile of [TILE_NEEDLE, TILE_ETHER, TILE_SYRINGE]) {
    let placed = false;
    while (!placed) {
      const r = Math.floor(Math.random() * SIZE);
      const c = Math.floor(Math.random() * SIZE);
      if (grid[r][c] === TILE_FREE) {
        grid[r][c] = tile;
        placed = true;
      }
    }
  }
}

function findStart(grid) {
  for (let r = 0; r < SIZE; r++)
    for (let c = 0; c < SIZE; c++)
      if (grid[r][c] === TILE_START) return { row: r, col: c };
  return { row: 0, col: 0 };
}

// ── Game flow ──────────────────────────────────────────────────────────────
function startGame(lvl) {
  level     = lvl;
  map       = buildMap(lvl);
  placeItems(map);
  const pos = findStart(map);
  hero      = { row: pos.row, col: pos.col, n: false, e: false, p: false };
  gameState = 'playing';

  document.getElementById('menu-screen').classList.remove('active');
  document.getElementById('end-screen').classList.remove('active');
  document.getElementById('level-label').textContent = levelLabel(lvl);

  updateHUD();
  render();
}

function restartLevel() {
  startGame(level);
}

function showMenu() {
  gameState = 'menu';
  document.getElementById('menu-screen').classList.add('active');
  document.getElementById('end-screen').classList.remove('active');
  document.getElementById('level-label').textContent = 'Choisissez un niveau';
  updateHUD();
}

function levelLabel(lvl) {
  return lvl === 'easy' ? 'Facile' : lvl === 'intermediate' ? 'Intermédiaire' : 'Difficile';
}

// ── HUD ────────────────────────────────────────────────────────────────────
function updateHUD() {
  document.getElementById('item-needle').classList.toggle('found',  hero.n);
  document.getElementById('item-ether').classList.toggle('found',   hero.e);
  document.getElementById('item-syringe').classList.toggle('found', hero.p);
}

// ── Movement ───────────────────────────────────────────────────────────────
function move(dr, dc) {
  if (gameState !== 'playing') return;

  const nr = hero.row + dr;
  const nc = hero.col + dc;

  if (nr < 0 || nr >= SIZE || nc < 0 || nc >= SIZE) return;
  if (map[nr][nc] === TILE_WALL) return;

  hero.row = nr;
  hero.col = nc;

  collectItem();
  updateHUD();
  render();
}

function collectItem() {
  const tile = map[hero.row][hero.col];

  if (tile === TILE_ETHER) {
    map[hero.row][hero.col] = TILE_FREE;
    hero.e = true;
  } else if (tile === TILE_NEEDLE) {
    map[hero.row][hero.col] = TILE_FREE;
    hero.n = true;
  } else if (tile === TILE_SYRINGE) {
    map[hero.row][hero.col] = TILE_FREE;
    hero.p = true;
  } else if (tile === TILE_GUARDIAN) {
    gameState = (hero.n && hero.e && hero.p) ? 'win' : 'lose';
    endGame();
  }
}

// ── End screen ─────────────────────────────────────────────────────────────
function endGame() {
  render();
  document.getElementById('end-img').src =
    gameState === 'win' ? 'pictures/gagnez.jpg' : 'pictures/mort.png';
  document.getElementById('end-screen').classList.add('active');
}
