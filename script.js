// COUNTDOWN
const weddingDate = new Date("March 20, 2026 19:00:00").getTime();

setInterval(() => {
  const now = new Date().getTime();
  const gap = weddingDate - now;

  const d = Math.floor(gap / (1000 * 60 * 60 * 24));
  const h = Math.floor((gap % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const m = Math.floor((gap % (1000 * 60 * 60)) / (1000 * 60));
  const s = Math.floor((gap % (1000 * 60)) / 1000);

  document.getElementById("days").innerText = d;
  document.getElementById("hours").innerText = h;
  document.getElementById("minutes").innerText = m;
  document.getElementById("seconds").innerText = s;
}, 1000);

// RSVP FORM

function submitForm(e) {
  e.preventDefault();

  alert("Thank you for confirming! 🎉");

  launchConfetti(); // 🎆 CONFETTI TRIGGER
}

// 🎵 MUSIC
let music = document.getElementById("music");
function toggleMusic() {
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
}

// 📩 WHATSAPP

function sendWhatsApp() {
  let phone = "916398965960";
  let message = "Hello! I will attend the wedding 🎉";

  launchConfetti(); // 🎆 CONFETTI

  let url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

function launchConfetti() {
  confetti({
    particleCount: 150,
    spread: 80,
    origin: { y: 0.6 },
  });

  // extra burst 🎆
  setTimeout(() => {
    confetti({
      particleCount: 100,
      spread: 120,
      origin: { y: 0.4 },
    });
  }, 300);
}

// POPUP AUTO OPEN
window.onload = function () {
  document.getElementById("invitePopup").style.display = "flex";
};

// CLOSE POPUP
function closePopup() {
  document.getElementById("invitePopup").style.display = "none";

  launchConfetti(); // 🎆 nice effect when opening invite
}

// 📸 IMAGE PREVIEW
function openPreview(src) {
  document.getElementById("imagePreview").style.display = "flex";
  document.getElementById("previewImg").src = src;
}

function closePreview() {
  document.getElementById("imagePreview").style.display = "none";
}

let currentIndex = 0;
let images = document.querySelectorAll(".gallery-img");

// OPEN
function openPreview(index) {
  currentIndex = index;
  document.getElementById("imagePreview").style.display = "flex";
  showImage();
}

// SHOW IMAGE
function showImage() {
  document.getElementById("previewImg").src = images[currentIndex].src;
}

// CLOSE
function closePreview() {
  document.getElementById("imagePreview").style.display = "none";
}

// NEXT
function nextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  showImage();
}

// PREVIOUS
function prevImage() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage();
}

// 📱 SWIPE SUPPORT
let startX = 0;

document.getElementById("imagePreview").addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

document.getElementById("imagePreview").addEventListener("touchend", (e) => {
  let endX = e.changedTouches[0].clientX;

  if (startX - endX > 50) {
    nextImage();
  } else if (endX - startX > 50) {
    prevImage();
  }
});

// 🎞️ AUTO SLIDESHOW
let slideInterval;

function startSlideshow() {
  slideInterval = setInterval(nextImage, 3000);
}

function stopSlideshow() {
  clearInterval(slideInterval);
}

// Start when open

function openPreview(index) {
  images = document.querySelectorAll(".gallery-img"); // refresh
  currentIndex = index;
  document.getElementById("imagePreview").style.display = "flex";
  showImage();
}

// Stop when close
function closePreview() {
  document.getElementById("imagePreview").style.display = "none";
  stopSlideshow();
}

// 🌙 DARK MODE
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");

  // Icon change
  const btn = document.querySelector(".dark-toggle");
  if (document.body.classList.contains("dark-mode")) {
    btn.innerHTML = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    btn.innerHTML = "🌙";
    localStorage.setItem("theme", "light");
  }
}

// Load saved theme
window.addEventListener("load", () => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    document.querySelector(".dark-toggle").innerHTML = "☀️";
  }
});

function createPetal() {
  const petal = document.createElement("div");
  petal.classList.add("petal");
  petal.innerHTML = "🌸";

  petal.style.left = Math.random() * 100 + "vw";
  petal.style.animationDuration = 5 + Math.random() * 5 + "s";

  document.body.appendChild(petal);

  setTimeout(() => petal.remove(), 10000);
}

setInterval(createPetal, 300);

const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});

