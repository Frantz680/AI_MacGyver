// ── Image registry ─────────────────────────────────────────────────────────
const IMG = {};

const IMG_SRC = {
  wall:     'pictures/Mur.png',
  free:     'pictures/libre.png',
  start:    'pictures/arriver.png',
  guardian: 'pictures/gardien.png',
  needle:   'pictures/aiguille.png',
  ether:    'pictures/ether.png',
  syringe:  'pictures/seringue.png',
  hero:     'pictures/macgyver.png',
  win:      'pictures/gagnez.jpg',
  dead:     'pictures/mort.png',
  home:     'pictures/accueil.jpg',
};

function loadImages(callback) {
  const keys = Object.keys(IMG_SRC);
  let count  = 0;
  for (const [key, src] of Object.entries(IMG_SRC)) {
    const img  = new Image();
    img.src    = src;
    img.onload = img.onerror = () => {
      IMG[key] = img;
      if (++count === keys.length) callback();
    };
  }
}

// ── Canvas setup ───────────────────────────────────────────────────────────
const canvas = document.getElementById('canvas');
const ctx    = canvas.getContext('2d');

// ── Drawing helpers ────────────────────────────────────────────────────────
function drawTile(img, col, row) {
  ctx.drawImage(img, col * CELL, row * CELL, CELL, CELL);
}

// ── Main render ────────────────────────────────────────────────────────────
function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (gameState === 'menu') return;

  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      const tile = map[r][c];
      switch (tile) {
        case TILE_WALL:
          drawTile(IMG.wall, c, r);
          break;
        case TILE_GUARDIAN:
          drawTile(IMG.free, c, r);
          drawTile(IMG.guardian, c, r);
          break;
        case TILE_START:
          drawTile(IMG.start, c, r);
          break;
        case TILE_NEEDLE:
          drawTile(IMG.free, c, r);
          drawTile(IMG.needle, c, r);
          break;
        case TILE_ETHER:
          drawTile(IMG.free, c, r);
          drawTile(IMG.ether, c, r);
          break;
        case TILE_SYRINGE:
          drawTile(IMG.free, c, r);
          drawTile(IMG.syringe, c, r);
          break;
        default:
          drawTile(IMG.free, c, r);
      }
    }
  }

  drawTile(IMG.hero, hero.col, hero.row);
}
