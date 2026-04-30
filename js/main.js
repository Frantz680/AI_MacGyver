// ── Keyboard ───────────────────────────────────────────────────────────────
document.addEventListener('keydown', e => {
  switch (e.key) {
    case 'ArrowUp':    e.preventDefault(); move(-1,  0); break;
    case 'ArrowDown':  e.preventDefault(); move( 1,  0); break;
    case 'ArrowLeft':  e.preventDefault(); move( 0, -1); break;
    case 'ArrowRight': e.preventDefault(); move( 0,  1); break;
    case 'F1':
      e.preventDefault();
      gameState === 'menu' ? startGame('easy') : restartLevel();
      break;
    case 'F2':
      e.preventDefault();
      gameState === 'menu' ? startGame('intermediate') : showMenu();
      break;
    case 'F3':
      e.preventDefault();
      if (gameState === 'menu') startGame('difficult');
      break;
  }
});

// ── Swipe (mobile) ─────────────────────────────────────────────────────────
let touchStartX = 0;
let touchStartY = 0;

canvas.addEventListener('touchstart', e => {
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}, { passive: true });

canvas.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;
  if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
  if (Math.abs(dx) > Math.abs(dy)) move(0, dx > 0 ? 1 : -1);
  else                              move(dy > 0 ? 1 : -1, 0);
}, { passive: true });

// ── Boot ───────────────────────────────────────────────────────────────────
loadImages(() => {
  ctx.drawImage(IMG.home, 0, 0, canvas.width, canvas.height);
});
