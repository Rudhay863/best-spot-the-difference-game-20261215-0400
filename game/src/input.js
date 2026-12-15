// Pointer and keyboard input, translated into the game's 1280x800
// logical coordinate space regardless of the canvas's display size.
export function attachInput(canvas, handlers) {
  function toLogical(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * 1280,
      y: ((event.clientY - rect.top) / rect.height) * 800,
    };
  }
  canvas.addEventListener('pointerdown', (event) => {
    canvas.focus();
    const p = toLogical(event);
    handlers.onPointer(p.x, p.y);
  });
  canvas.addEventListener('pointermove', (event) => {
    const p = toLogical(event);
    handlers.onHover(p.x, p.y);
  });
  window.addEventListener('keydown', (event) => {
    if (handlers.onKey(event)) event.preventDefault();
  });
}

export function inside(x, y, rect) {
  return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
}
