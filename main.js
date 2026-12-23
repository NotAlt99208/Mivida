document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("galaxy-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  let cx = 0;
  let cy = 0;
  let angleOffset = 0;

  const stars = [];
  const spiralParticles = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    cx = width / 2;
    cy = height / 2;
  }

  function initGalaxy() {
    stars.length = 0;
    spiralParticles.length = 0;

    // Estrellas de fondo parpadeantes
    const starCount = 160;
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.8 + 0.4,
        alpha: Math.random(),
        speed: Math.random() * 0.02 + 0.005
      });
    }

    // Partículas en espiral morada/lila
    const arms = 4;
    const count = 260;
    const colors = ["#f5d0fe", "#e879f9", "#c084fc", "#9333ea", "#a855f7"];

    for (let i = 0; i < count; i++) {
      const arm = i % arms;
      const dist = (Math.random() * 0.9 + 0.08) * Math.min(width, height) * 0.56;
      const baseAngle = (arm * ((Math.PI * 2) / arms)) + dist * 0.015;
      spiralParticles.push({
        dist,
        baseAngle,
        spread: (Math.random() - 0.5) * 0.55,
        size: Math.random() * 2.6 + 0.8,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  function draw() {
    // Fondo oscuro con ligero degradado nebuloso morado
    const bg = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(width, height) * 0.65);
    bg.addColorStop(0, "#3b0764");
    bg.addColorStop(0.35, "#19072e");
    bg.addColorStop(1, "#070312");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Estrellas parpadeando
    for (const s of stars) {
      s.alpha += s.speed;
      const opacity = 0.25 + Math.abs(Math.sin(s.alpha)) * 0.75;
      ctx.fillStyle = `rgba(245, 243, 255, ${opacity})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Espiral de la galaxia girando suavemente
    angleOffset += 0.0022;
    for (const p of spiralParticles) {
      const a = p.baseAngle + p.spread + angleOffset;
      const x = cx + Math.cos(a) * p.dist;
      const y = cy + Math.sin(a) * p.dist * 0.68; // perspectiva elíptica

      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(x, y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.shadowBlur = 0;

    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", () => {
    resize();
    initGalaxy();
  });

  resize();
  initGalaxy();
  draw();
});
