// Birthday target: 29 December 2026, 12:00 AM India Standard Time.
const birthdayTime = new Date("2026-12-29T00:00:00+05:30").getTime();

function updateCountdown() {
  const difference = birthdayTime - Date.now();

  if (difference <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach((id) => {
      document.getElementById(id).textContent = "00";
    });
    document.getElementById("countmsg").textContent =
      "Happy Birthday, my love! 🎂💗";
    return;
  }

  const values = [
    Math.floor(difference / 86400000),
    Math.floor(difference / 3600000) % 24,
    Math.floor(difference / 60000) % 60,
    Math.floor(difference / 1000) % 60
  ];

  ["days", "hours", "minutes", "seconds"].forEach((id, index) => {
    document.getElementById(id).textContent =
      String(values[index]).padStart(2, "0");
  });
}

updateCountdown();
setInterval(updateCountdown, 1000);

// Floating hearts decoration.
for (let i = 0; i < 18; i++) {
  const heart = document.createElement("div");
  heart.className = "floating";
  heart.textContent = "♥";
  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.fontSize = `${12 + Math.random() * 20}px`;
  heart.style.animationDelay = `${-Math.random() * 12}s`;
  heart.style.animationDuration = `${9 + Math.random() * 9}s`;
  document.body.appendChild(heart);
}
