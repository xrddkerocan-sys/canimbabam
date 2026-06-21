const questionScreen = document.getElementById("questionScreen");
const celebrateScreen = document.getElementById("celebrateScreen");
const messageScreen = document.getElementById("messageScreen");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const buttonArea = document.getElementById("buttonArea");
const messageBtn = document.getElementById("messageBtn");
const confettiBox = document.getElementById("confettiBox");

let confettiInterval = null;

function showScreen(screen) {
  document.querySelectorAll(".screen").forEach((s) => {
    s.classList.remove("active");
  });

  screen.classList.add("active");
}

function moveNoButton() {
  const area = buttonArea.getBoundingClientRect();
  const btn = noBtn.getBoundingClientRect();

  const margin = 8;
  const maxX = area.width - btn.width - margin;
  const maxY = area.height - btn.height - margin;

  const randomX = Math.max(margin, Math.random() * maxX);
  const randomY = Math.max(margin, Math.random() * maxY);

  noBtn.style.left = `${randomX}px`;
  noBtn.style.top = `${randomY}px`;

  noBtn.animate(
    [
      { transform: "scale(1)" },
      { transform: "scale(1.08)" },
      { transform: "scale(1)" }
    ],
    {
      duration: 520,
      easing: "ease-out"
    }
  );
}

noBtn.addEventListener("mouseenter", moveNoButton);

noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  moveNoButton();
});

noBtn.addEventListener("click", (e) => {
  e.preventDefault();
  moveNoButton();
});

function createConfetti() {
  const icons = ["❤️", "💖", "✨", "🎉", "💝", "⭐"];

  for (let i = 0; i < 75; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.textContent = icons[Math.floor(Math.random() * icons.length)];
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.animationDelay = `${Math.random() * 1.2}s`;
    piece.style.fontSize = `${18 + Math.random() * 22}px`;

    confettiBox.appendChild(piece);

    setTimeout(() => {
      piece.remove();
    }, 4200);
  }
}

yesBtn.addEventListener("click", () => {
  showScreen(celebrateScreen);
  createConfetti();

  if (!confettiInterval) {
    confettiInterval = setInterval(createConfetti, 2800);
  }
});

messageBtn.addEventListener("click", () => {
  showScreen(messageScreen);

  if (confettiInterval) {
    clearInterval(confettiInterval);
    confettiInterval = null;
  }
});