// Fundo ASCII reativo: ondas animadas + o rato "acende" e empurra os caracteres
(() => {
  const canvas = document.getElementById('ascii');
  const ctx = canvas.getContext('2d');
  const CHARS = ' .:-=+*#%@';
  const CELL_W = 11, CELL_H = 18;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let cols, rows, dpr;
  const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
  const ripples = [];

  function resize() {
    dpr = window.devicePixelRatio || 1;
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    canvas.style.width = innerWidth + 'px';
    canvas.style.height = innerHeight + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = '14px "JetBrains Mono", "Courier New", monospace';
    ctx.textBaseline = 'top';
    cols = Math.ceil(innerWidth / CELL_W);
    rows = Math.ceil(innerHeight / CELL_H);
  }

  function draw(t) {
    t *= 0.001;
    mouse.x += (mouse.tx - mouse.x) * 0.15;
    mouse.y += (mouse.ty - mouse.y) * 0.15;

    ctx.fillStyle = '#0b0d0a';
    ctx.fillRect(0, 0, innerWidth, innerHeight);

    for (let r = 0; r < ripples.length; r++) {
      ripples[r].age += 1 / 60;
      if (ripples[r].age > 2.5) ripples.splice(r--, 1);
    }

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const px = x * CELL_W, py = y * CELL_H;

        // campo base: ondas lentas
        let v = Math.sin(x * 0.08 + t * 0.7) + Math.cos(y * 0.12 - t * 0.5)
              + Math.sin((x + y) * 0.05 + t * 0.3);
        v = (v + 3) / 6; // 0..1
        v *= 0.7;

        // rato: brilho perto do cursor
        const dx = px - mouse.x, dy = py - mouse.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        const glow = Math.max(0, 1 - d / 180);
        v += glow * glow * 0.9;

        // cliques: anéis a expandir
        for (const rp of ripples) {
          const rd = Math.hypot(px - rp.x, py - rp.y);
          const ring = Math.abs(rd - rp.age * 400);
          if (ring < 40) v += (1 - ring / 40) * (1 - rp.age / 2.5) * 0.8;
        }

        v = Math.min(1, v);
        const ch = CHARS[Math.floor(v * (CHARS.length - 1))];
        if (ch === ' ') continue;

        // empurra ligeiramente os caracteres para longe do rato
        const push = glow * 10;
        const ox = d ? (dx / d) * push : 0, oy = d ? (dy / d) * push : 0;

        const g = 60 + v * 120;
        ctx.fillStyle = `rgb(${g * 0.75 | 0}, ${g | 0}, ${g * 0.55 | 0})`;
        ctx.fillText(ch, px + ox, py + oy);
      }
    }
    if (!reduce) requestAnimationFrame(draw);
  }

  addEventListener('resize', resize);
  addEventListener('pointermove', e => { mouse.tx = e.clientX; mouse.ty = e.clientY; });
  addEventListener('pointerleave', () => { mouse.tx = mouse.ty = -9999; });
  addEventListener('pointerdown', e => {
    if (ripples.length < 6) ripples.push({ x: e.clientX, y: e.clientY, age: 0 });
  });

  resize();
  requestAnimationFrame(draw);
})();
