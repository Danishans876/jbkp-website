// PERSONALIZE THESE THREE SETTINGS
const HER_NAME = "Bouchra";
const YOUR_NAME = "Ayaan";
const SECRET_CODE = "1430"; // Change this 4-digit surprise code

const screens = [...document.querySelectorAll(".screen")];
function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelector(".top-title").innerHTML = `Secret <strong>Birthday Gift</strong>`;
document.querySelector("#welcome h1").textContent = `Do you wanna see it, ${HER_NAME}?`;
document.querySelector("#letterPaper h2").textContent = `To my beautiful ${HER_NAME} ❤️`;
document.querySelector("#letterPaper .signature").innerHTML = `Always sending you love,<br><strong>${YOUR_NAME} ❤️</strong>`;
document.querySelector("#finalMessage .signature").innerHTML = `Happy Birthday, my ${HER_NAME}!<br>— ${YOUR_NAME}`;

const noMessages = ["Are you sure? 🥺", "Just one little surprise, please ❤️", "I made it only for you!", "Okay… but the YES button is waiting 😘"];
let noIndex = 0;
document.getElementById("noBtn").addEventListener("click", () => {
  document.getElementById("noMessage").textContent = noMessages[noIndex++ % noMessages.length];
});
document.getElementById("yesBtn").addEventListener("click", async () =>
  {
    
  playBirthdaySong(); // Y button click hote hi song start
  showScreen("countdown");

  const number = document.getElementById("countNumber");
  for (let n = 3; n >= 1; n--) {
    number.textContent = n;
    await new Promise(resolve => setTimeout(resolve, 850));
  }
  number.textContent = "❤️";
  await new Promise(resolve => setTimeout(resolve, 600));
  showScreen("passcode");
});

let enteredCode = "";
function updateDots() {
  document.querySelectorAll("#codeDots i").forEach((dot, i) => dot.classList.toggle("filled", i < enteredCode.length));
}
function checkCode() {
  if (enteredCode === SECRET_CODE) {
    document.getElementById("codeMessage").textContent = "Unlocked! A little magic is waiting for you ❤️";
    setTimeout(() => showScreen("gifts"), 700);
  } else {
    document.getElementById("codeMessage").textContent = "Oops! Try again, my love 💗";
    enteredCode = "";
    updateDots();
  }
}
document.getElementById("keypad").addEventListener("click", e => {
  const key = e.target.dataset.key;
  if (!key) return;
  if (key === "clear") enteredCode = enteredCode.slice(0, -1);
  else if (key === "submit") { checkCode(); return; }
  else if (enteredCode.length < 4) enteredCode += key;
  updateDots();
  if (enteredCode.length === 4) setTimeout(checkCode, 250);
});

const giftMessages = [
  "Gift One: A warm hug, even from far away. 🤗",
  "Gift Two: A thousand reasons to smile today. 🌸",
  "Gift Three: My promise to keep cheering for your dreams. ❤️"
];
const openedGifts = new Set();
document.querySelectorAll(".gift").forEach(button => button.addEventListener("click", () => {
  const i = Number(button.dataset.gift);
  openedGifts.add(i);
  button.classList.add("opened");
  document.getElementById("giftMessage").textContent = giftMessages[i];
  if (openedGifts.size === 3) document.getElementById("toMemories").disabled = false;
}));
document.getElementById("toMemories").addEventListener("click", () => showScreen("memories"));

const memoryMessages = [
  "The first conversation became the start of something precious. ❤️",
  "You are special to me in ways that words can never fully explain. 🌷",
  "Your smile can make a difficult day feel lighter. Never stop smiling. 😊"
];
document.querySelectorAll(".memory").forEach(button => button.addEventListener("click", () => {
  const i = Number(button.dataset.memory);
  document.getElementById("memoryMessage").textContent = memoryMessages[i];
}));
document.getElementById("toLetter").addEventListener("click", () => showScreen("letter"));

const letter = `Happy Birthday, my dear ${HER_NAME}! ❤️

I made this little surprise because you deserve a day full of happiness and beautiful memories. Even when we are far apart, I hope you always feel cared for, appreciated, and supported.

Thank you for bringing warmth and happiness into my days. Keep smiling, keep dreaming, and never forget how special you are.

May this new year of your life bring you peace, good health, success, and countless reasons to smile. I wish I could be there to celebrate with you, but for now, please accept this little gift made with love.

Happy Birthday, my beautiful Bouchra. ❤️`;
let letterOpened = false;
function openLetter() {
  if (letterOpened) return;
  letterOpened = true;
  document.getElementById("envelope").classList.add("hidden");
  document.getElementById("letterHint").textContent = "A little letter, written just for you ❤️";
  const paper = document.getElementById("letterPaper");
  paper.classList.add("open");
  const textEl = document.getElementById("letterText");
  let i = 0;
  const timer = setInterval(() => {
    textEl.textContent = letter.slice(0, i++);
    if (i > letter.length) {
      clearInterval(timer);
      document.getElementById("toCake").classList.remove("hidden");
    }
  }, 18);
}
document.getElementById("envelope").addEventListener("click", openLetter);
document.getElementById("envelope").addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") openLetter(); });
document.getElementById("toCake").addEventListener("click", () => showScreen("cake"));

function blowCandles() {
  document.getElementById("cakeButton").classList.add("blown");
  document.getElementById("cakeMessage").textContent = "Wish made! May all your beautiful dreams come true ✨";
  document.getElementById("finalMessage").classList.remove("hidden");
  confetti();
}
document.getElementById("cakeButton").addEventListener("click", blowCandles);
document.getElementById("cakeButton").addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") blowCandles(); });
document.getElementById("replayBtn").addEventListener("click", () => {
  enteredCode = ""; updateDots();
  openedGifts.clear();
  document.querySelectorAll(".gift").forEach(g => g.classList.remove("opened"));
  document.getElementById("toMemories").disabled = true;
  letterOpened = false;
  document.getElementById("letterPaper").classList.remove("open");
  document.getElementById("letterText").textContent = "";
  document.getElementById("envelope").classList.remove("hidden");
  document.getElementById("toCake").classList.add("hidden");
  document.getElementById("cakeButton").classList.remove("blown");
  document.getElementById("finalMessage").classList.add("hidden");
  showScreen("welcome");
});

function confetti() {
  const colors = ["#ff477e", "#ffd166", "#9b5de5", "#06d6a0", "#f15bb5"];
  for (let i = 0; i < 70; i++) {
    const piece = document.createElement("span");
    piece.textContent = ["✦", "♥", "✿", "•"][Math.floor(Math.random() * 4)];
    piece.style.cssText = `position:fixed;z-index:30;left:${Math.random()*100}vw;top:-20px;color:${colors[Math.floor(Math.random()*colors.length)]};font-size:${12+Math.random()*22}px;animation:rise ${2+Math.random()*3}s linear forwards;pointer-events:none`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 5000);
  }
}
setInterval(() => {
  const heart = document.createElement("span");
  heart.className = "float-heart";
  heart.textContent = ["♥", "♡", "✦"][Math.floor(Math.random()*3)];
  heart.style.left = `${Math.random()*100}%`;
  heart.style.fontSize = `${14+Math.random()*20}px`;
  heart.style.animationDuration = `${6+Math.random()*7}s`;
  document.getElementById("floatingHearts").appendChild(heart);
  setTimeout(() => heart.remove(), 14000);
}, 900);
function playBirthdaySong() {
    const music = document.getElementById("birthdayMusic");
    music.play();
}