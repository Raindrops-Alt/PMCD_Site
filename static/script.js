// --- Cookie helpers ---
function setCookie(name, value, days) {
  const expires = new Date(Date.now() + days*24*60*60*1000).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/`;
}

function getCookie(name) {
  const cookies = document.cookie.split("; ");
  for (let c of cookies) {
    const [key, val] = c.split("=");
    if (key === name) return decodeURIComponent(val);
  }
  return null;
}

// --- Generic UI helpers ---
function fadeIn(element, delay = 0, duration = 1.5) {
  if (!element) return;
  element.style.opacity = 0;
  setTimeout(() => {
    element.style.transition = `opacity ${duration}s`;
    element.style.opacity = 1;
  }, delay);
}

function toggleButtons(buttons, enable) {
  buttons.forEach(btn => {
    btn.disabled = !enable;
    btn.classList.toggle("locked", !enable);
  });
}

function updateProgress(progressObj, fillEl, amount = 0) {
  progressObj.percent = Math.min(100, (progressObj.percent || 0) + amount);
  fillEl.style.width = progressObj.percent + "%";
}

// --- Stars animation ---
function initStars(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let stars = [], w, h;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    stars = Array.from({length:120}, () => ({
      x: Math.random()*w, y: Math.random()*h,
      r: Math.random()*2+1,
      angle: Math.random()*Math.PI*2,
      radius: Math.random()*50+20,
      speed: Math.random()*0.003+0.001
    }));
  }

  function draw() {
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle="white";
    stars.forEach(s => {
      const x = s.x + Math.cos(s.angle)*s.radius;
      const y = s.y + Math.sin(s.angle)*s.radius;
      ctx.beginPath(); ctx.arc(x,y,s.r,0,Math.PI*2); ctx.fill();
      s.angle += s.speed;
    });
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
}

// --- Category page progress ---
function initCategoryProgress(moduleName, trackName) {
  const preBtn = document.querySelector(".assessment-btn");
  const studyBtns = document.querySelectorAll(".study-btn");
  const practiceBtns = document.querySelectorAll(".practice-btn");
  const fill = document.querySelector(".progress-fill");
  if (!fill) return;

  const key = `progress_${moduleName}_${trackName}`;
  let progress = getCookie(key) ? JSON.parse(getCookie(key)) : {percent:0, preAssessment:false};
  fill.style.width = progress.percent + "%";
  toggleButtons([...studyBtns, ...practiceBtns], progress.preAssessment);

  if (progress.preAssessment) {
    preBtn.disabled = true;
    preBtn.textContent = "Pre-Assessment Completed ✅";
    preBtn.classList.add("completed");
  }

  preBtn.addEventListener("click", () => {
    if (!progress.preAssessment) {
      progress.preAssessment = true;
      preBtn.disabled = true;
      preBtn.textContent = "Pre-Assessment Completed ✅";
      preBtn.classList.add("completed");
      toggleButtons([...studyBtns, ...practiceBtns], true);
            setCookie(key, JSON.stringify(progress), 30);
    }
  });

  [...studyBtns, ...practiceBtns].forEach(btn => {
    btn.addEventListener("click", () => {
      if (progress.preAssessment) {
        updateProgress(progress, fill, 10);
        setCookie(key, JSON.stringify(progress), 30);
      }
    });
  });
}

// --- Hub page track storage ---
function initHubProgress() {
  const links = document.querySelectorAll(".track a");
  links.forEach(link => {
    link.addEventListener("click", (e) => {
      const moduleDiv = e.target.closest(".module");
      const moduleName = moduleDiv.querySelector("h2").textContent;
      const track = e.target.classList.contains("beginner") ? "beginner" : "advanced";

      let hub = getCookie("hubProgress") ? JSON.parse(getCookie("hubProgress")) : {};
      hub[moduleName] = track;
      setCookie("hubProgress", JSON.stringify(hub), 30);
    });
  });

  const hub = getCookie("hubProgress") ? JSON.parse(getCookie("hubProgress")) : {};
  document.querySelectorAll(".module").forEach(mod => {
    const moduleName = mod.querySelector("h2").textContent;
    const chosen = mod.querySelector(`.btn.${hub[moduleName]}`);
    if (chosen) chosen.classList.add("completed");
  });
}

// --- Main DOMContentLoaded ---
document.addEventListener("DOMContentLoaded", () => {
  // Navbar + hero
  fadeIn(document.querySelector("nav"), 200);
  fadeIn(document.querySelector(".hero-left"), 500);

  // Background
  const bg = document.querySelector(".background");
  if (bg) bg.style.animationDuration = "10s";

  // Stars
  initStars(document.getElementById("stars"));

  // Progress / cookies
  if (typeof moduleName !== "undefined" && typeof trackName !== "undefined") {
    initCategoryProgress(moduleName, trackName);
  }
  initHubProgress();
});
