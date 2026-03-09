// عداد الأيام بينكم
let startDate = new Date("2026-01-10");
let today = new Date();
let diff = today - startDate;
let days = Math.floor(diff / (1000*60*60*24));
document.getElementById("days").innerText = days;

// تشغيل الأغنية
function playMusic() {
  document.getElementById("song").play();
}

// إنشاء القلوب المتحركة
function createHeart() {
  let heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "❤️";
  heart.style.left = Math.random()*100 + "vw";
  heart.style.animationDuration = (Math.random()*3+3) + "s";
  document.body.appendChild(heart);
  setTimeout(() => { heart.remove(); }, 6000);
}
setInterval(createHeart, 400);