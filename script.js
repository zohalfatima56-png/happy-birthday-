// ===== SIMPLE FEW-SECONDS COUNTDOWN =====

// CHANGE THIS NUMBER (seconds)
let timeLeft = 10;  // change to 5, 7, etc.

const countdown = setInterval(() => {

  document.getElementById("days").innerHTML = 0;
  document.getElementById("hours").innerHTML = 0;
  document.getElementById("minutes").innerHTML = 0;
  document.getElementById("seconds").innerHTML = timeLeft;

  timeLeft--;

  if (timeLeft < 0) {
    clearInterval(countdown);
    document.getElementById("openBtn").classList.remove("hidden");
  }

}, 1000);


// BUTTON CLICK → SHOW BIRTHDAY SECTION
document.getElementById("openBtn").addEventListener("click", () => {
  document.getElementById("countdownSection").classList.add("hidden");
  document.getElementById("birthdaySection").classList.remove("hidden");
});


// GIFT CLICK → SHOW MESSAGE + CONFETTI
document.getElementById("giftCard").addEventListener("click", () => {
  document.getElementById("birthdayMessage").classList.remove("hidden");
  startConfetti();
});


// ===== CONFETTI EFFECT =====
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confetti = [];

function startConfetti() {
  for (let i = 0; i < 150; i++) {
    confetti.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 6
    });
  }
  animate();
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  confetti.forEach((c, i) => {
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fillStyle = `hsl(${Math.random()*360},100%,50%)`;
    ctx.fill();
    c.y += 2;
    if (c.y > canvas.height) confetti[i].y = 0;
  });

  requestAnimationFrame(animate);
}