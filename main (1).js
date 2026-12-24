document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("galaxy-canvas");
  let isWarping = false;

  // Fondo animado de galaxia y estrellas en todas las páginas
  if (canvas) {
    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    let cx = 0;
    let cy = 0;
    let angleOffset = 0;
    let warpSpeed = 1;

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

      const starCount = 170;
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.8 + 0.4,
          alpha: Math.random(),
          speed: Math.random() * 0.02 + 0.005
        });
      }

      const arms = 4;
      const count = 280;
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
      const bg = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(width, height) * 0.65);
      bg.addColorStop(0, "#3b0764");
      bg.addColorStop(0.35, "#19072e");
      bg.addColorStop(1, "#070312");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      for (const s of stars) {
        s.alpha += s.speed * (isWarping ? 4 : 1);
        const opacity = 0.25 + Math.abs(Math.sin(s.alpha)) * 0.75;
        ctx.fillStyle = `rgba(245, 243, 255, ${opacity})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * (isWarping ? 1.8 : 1), 0, Math.PI * 2);
        ctx.fill();
      }

      if (isWarping) {
        warpSpeed = Math.min(warpSpeed * 1.07, 14);
      }

      angleOffset += 0.0022 * warpSpeed;
      for (const p of spiralParticles) {
        if (isWarping) {
          p.dist *= 1.045;
        }
        const a = p.baseAngle + p.spread + angleOffset;
        const x = cx + Math.cos(a) * p.dist;
        const y = cy + Math.sin(a) * p.dist * 0.68;

        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = isWarping ? 18 : 10;
        ctx.beginPath();
        ctx.arc(x, y, p.size * (isWarping ? 1.5 : 1), 0, Math.PI * 2);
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
  }

  // Transición de acercamiento (zoom al universo) al hacer clic
  function triggerWarp(targetUrl) {
    if (!targetUrl || isWarping) return;
    isWarping = true;
    document.body.classList.add("is-warping");

    setTimeout(() => {
      window.location.href = targetUrl;
    }, 850);
  }

  document.querySelectorAll("[data-warp]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      triggerWarp(el.getAttribute("data-warp"));
    });
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        triggerWarp(el.getAttribute("data-warp"));
      }
    });
  });

  // Explosión de corazones
  function burstHearts(originEl, count = 18) {
    const rect = originEl
      ? originEl.getBoundingClientRect()
      : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const emojis = ["💜", "💟", "✨", "💖", "❄️"];

    for (let i = 0; i < count; i++) {
      const heart = document.createElement("span");
      heart.className = "burst-heart";
      heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      const angle = (Math.PI * 2 * i) / count;
      const dist = 70 + Math.random() * 130;
      heart.style.left = `${cx}px`;
      heart.style.top = `${cy}px`;
      heart.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      heart.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
      document.body.appendChild(heart);

      setTimeout(() => heart.remove(), 950);
    }
  }

  // Lo que amo: tarjetas interactivas
  document.querySelectorAll(".flip-card").forEach((card) => {
    card.addEventListener("click", () => {
      const front = card.querySelector(".flip-front");
      const back = card.querySelector(".flip-back");
      const isOpen = card.classList.toggle("is-open");
      card.setAttribute("aria-pressed", String(isOpen));
      if (isOpen) {
        front.setAttribute("hidden", "");
        back.removeAttribute("hidden");
        burstHearts(card, 10);
      } else {
        back.setAttribute("hidden", "");
        front.removeAttribute("hidden");
      }
    });
  });

  // Mi amor: barra de flecha que crece y rompe límites
  const growBtn = document.getElementById("grow-love-btn");
  const resetBtn = document.getElementById("reset-love-btn");
  const loveBar = document.getElementById("love-bar");
  const meterShell = document.getElementById("meter-shell");
  const percentText = document.getElementById("love-percent-text");
  const levelLabel = document.getElementById("love-level-label");
  const loveMessage = document.getElementById("love-message");

  if (growBtn && loveBar) {
    const stages = [
      {
        width: "28%",
        percent: "25%",
        label: "Aquella noche en el parque",
        message: "Desde ese abrazo sincero al atardecer, mi amor empezó a crecer. 💜",
        broken: false
      },
      {
        width: "60%",
        percent: "60%",
        label: "Navidades y pijamas iguales",
        message: "Cada risa y cada película juntos lo hizo más grande todavía. 🎄",
        broken: false
      },
      {
        width: "100%",
        percent: "100%",
        label: "¡Llegó al límite de la barra!",
        message: "Aquí se suponía que terminaba el medidor... pero dale un toque más. ✨",
        broken: false
      },
      {
        width: "110%",
        percent: "500% 🚀",
        label: "¡Límite roto!",
        message: "¡Ups! La flecha rompió el límite de la barra porque no cabe tanto amor. 💜",
        broken: true
      },
      {
        width: "116%",
        percent: "∞ (Infinito)",
        label: "Amor sin límites",
        message: "Mi amor por ti va creciendo cada día y rompe cualquier límite que exista. ¡Te amo! 💜✨",
        broken: true
      }
    ];

    let step = -1;

    growBtn.addEventListener("click", () => {
      step = Math.min(step + 1, stages.length - 1);
      const current = stages[step];

      loveBar.style.width = current.width;
      percentText.textContent = current.percent;
      levelLabel.textContent = current.label;
      loveMessage.textContent = current.message;

      if (current.broken) {
        meterShell.classList.add("is-broken");
        burstHearts(meterShell, 28);
      } else {
        meterShell.classList.remove("is-broken");
        burstHearts(growBtn, 10);
      }

      if (step === stages.length - 1) {
        growBtn.textContent = "Sigue creciendo sin parar ∞";
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        step = -1;
        loveBar.style.width = "6%";
        percentText.textContent = "0%";
        levelLabel.textContent = "Nivel actual: Comenzando...";
        loveMessage.textContent = "Toca el botón de abajo para hacer crecer la flecha 💜";
        meterShell.classList.remove("is-broken");
        growBtn.textContent = "Hacer crecer mi amor 💜";
      });
    }
  }
});
