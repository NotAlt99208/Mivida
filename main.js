document.addEventListener("DOMContentLoaded", () => {
  const floatingLayer = document.getElementById("floating-layer");

  // Lluvia suave de nieve y corazones lila/morado en todas las páginas
  function spawnFloatingItem() {
    if (!floatingLayer) return;
    const items = ["💜", "🤍", "❄️", "✨", "💟"];
    const el = document.createElement("span");
    el.className = "floating-item";
    el.textContent = items[Math.floor(Math.random() * items.length)];
    el.style.left = `${Math.random() * 100}vw`;
    el.style.fontSize = `${12 + Math.random() * 14}px`;
    el.style.animationDuration = `${6 + Math.random() * 6}s`;
    floatingLayer.appendChild(el);

    setTimeout(() => {
      el.remove();
    }, 12500);
  }

  setInterval(spawnFloatingItem, 550);

  // Explosión de corazones desde un punto o botón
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

  // Portada: botón de lluvia de corazones
  const burstBtn = document.getElementById("burst-hearts-btn");
  if (burstBtn) {
    burstBtn.addEventListener("click", () => burstHearts(burstBtn, 24));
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
        burstHearts(card, 8);
      } else {
        back.setAttribute("hidden", "");
        front.removeAttribute("hidden");
      }
    });
  });

  // Mi amor: barrita de flecha que crece y rompe límites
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
