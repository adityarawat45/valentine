const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const message = document.getElementById("message");
const hearts = document.querySelector(".hearts");
const bgm = document.getElementById("bgm");

let noScale = 1;

// Floating hearts generator
setInterval(() => {
  const heart = document.createElement("span");
  heart.innerText = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (4 + Math.random() * 4) + "s";
  hearts.appendChild(heart);
  setTimeout(() => heart.remove(), 8000);
}, 400);

// No button moves + shrinks
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 160 - 80;
  const y = Math.random() * 120 - 60;
  noScale = Math.max(0.5, noScale - 0.1);
  noBtn.style.transform = `translate(${x}px, ${y}px) scale(${noScale})`;
});

// Yes click -> go to surprise page
yesBtn.addEventListener("click", () => {
  message.innerText = "Yay! 💖 I knew you'd say yes 🥰";
  setTimeout(() => {
    window.location.href = "surprise.html";
  }, 900);
});

// Mobile autoplay fix
document.body.addEventListener("click", () => {
  bgm.play().catch(()=>{});
}, { once: true });
