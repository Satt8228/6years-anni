document.addEventListener("DOMContentLoaded", () => {
  // =========================================================
  // 1. Ambient Falling Hearts
  // =========================================================
  const ambientLayer = document.getElementById("ambientLayer");
  const heartSymbols = ["💖", "💕", "🌸", "💗", "✨"];

  function spawnAmbientHeart() {
    if (!ambientLayer) return;
    const el = document.createElement("span");
    el.className = "ambient-heart";
    el.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    el.style.left = `${Math.random() * 96}%`;
    const duration = 6 + Math.random() * 5;
    el.style.animationDuration = `${duration}s`;
    ambientLayer.appendChild(el);
    setTimeout(() => el.remove(), duration * 1000);
  }

  setInterval(spawnAmbientHeart, 1100);
  for (let i = 0; i < 6; i++) spawnAmbientHeart();

  // =========================================================
  // 2. Top Loading Bar & Screen Navigation
  // =========================================================
  const topProgressBar = document.getElementById("topProgressBar");
  const screens = document.querySelectorAll(".screen");

  function animateTopProgress(targetPercent) {
    if (!topProgressBar) return;
    topProgressBar.style.transition = "none";
    topProgressBar.style.width = "6%";
    void topProgressBar.offsetWidth; // force reflow
    requestAnimationFrame(() => {
      topProgressBar.style.transition = "width 0.65s cubic-bezier(0.22, 1, 0.36, 1)";
      topProgressBar.style.width = `${targetPercent}%`;
    });
  }

  function showScreen(screenId) {
    screens.forEach((sec) => sec.classList.remove("active"));
    const target = document.getElementById(screenId);
    if (target) {
      target.classList.add("active");
      const pct = Number(target.dataset.progress || 10);
      animateTopProgress(pct);
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (screenId === "page-4") triggerButterflyLines();
    }
  }

  // =========================================================
  // 3. Entry PIN Lock In (Valid Passcode: 30122020)
  // =========================================================
  const VALID_PIN = "30122020";
  let enteredPin = "";

  const pinDigits = document.querySelectorAll("#pinBoxes .pin-digit");
  const pinStatusMsg = document.getElementById("pinStatusMsg");
  const bearBox = document.getElementById("bearBox");
  const bearHappySvg = document.getElementById("bearHappySvg");
  const bearSulkSvg = document.getElementById("bearSulkSvg");
  const burstLayer = document.getElementById("burstLayer");

  function renderPinBoxes() {
    pinDigits.forEach((box, idx) => {
      if (idx < enteredPin.length) {
        box.textContent = "💗";
        box.classList.add("filled");
      } else {
        box.textContent = "";
        box.classList.remove("filled");
      }
    });
  }

  function triggerFlowerBurst() {
    if (!burstLayer) return;
    const icons = ["🌸", "🌺", "💖", "✨", "🌷", "💐"];
    for (let i = 0; i < 32; i++) {
      const p = document.createElement("span");
      p.className = "burst-particle";
      p.textContent = icons[i % icons.length];
      p.style.left = "50%";
      p.style.top = "50%";
      const angle = (Math.PI * 2 * i) / 32;
      const dist = 90 + Math.random() * 190;
      p.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      p.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
      burstLayer.appendChild(p);
      setTimeout(() => p.remove(), 1250);
    }
  }

  function handlePinDigit(digit) {
    if (enteredPin.length >= 8) return;
    enteredPin += digit;
    renderPinBoxes();

    if (enteredPin.length === 8) {
      if (enteredPin === VALID_PIN) {
        bearSulkSvg.classList.add("hidden");
        bearHappySvg.classList.remove("hidden");
        pinStatusMsg.textContent = "Unlocked! Welcome Chaw 💖🌸";
        triggerFlowerBurst();
        setTimeout(() => {
          showScreen("page-1");
        }, 900);
      } else {
        // Sulk bear & shake feedback
        bearHappySvg.classList.add("hidden");
        bearSulkSvg.classList.remove("hidden");
        bearBox.classList.remove("bear-shake");
        void bearBox.offsetWidth;
        bearBox.classList.add("bear-shake");
        pinStatusMsg.textContent = "မှားနေတယ်နော် ဝက်ဝံလေး စိတ်ကောက်ပြီ! 🐻💢";
        setTimeout(() => {
          enteredPin = "";
          renderPinBoxes();
        }, 650);
      }
    }
  }

  document.querySelectorAll(".key-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.key;
      const action = btn.dataset.action;
      if (key !== undefined) {
        handlePinDigit(key);
      } else if (action === "clear") {
        enteredPin = "";
        renderPinBoxes();
      } else if (action === "back") {
        enteredPin = enteredPin.slice(0, -1);
        renderPinBoxes();
      }
    });
  });

  // Physical keyboard support on PIN screen
  document.addEventListener("keydown", (e) => {
    const pinScreen = document.getElementById("screen-pin");
    if (!pinScreen || !pinScreen.classList.contains("active")) return;
    if (/^[0-9]$/.test(e.key)) {
      handlePinDigit(e.key);
    } else if (e.key === "Backspace") {
      enteredPin = enteredPin.slice(0, -1);
      renderPinBoxes();
    }
  });

  // =========================================================
  // 4. Live Timers Since 30.12.2020 & Annual Countdown
  // =========================================================
  const START_DATE = new Date(2020, 11, 30, 0, 0, 0); // Dec 30, 2020

  function updateTimers() {
    const now = new Date();
    const diffMs = Math.max(0, now - START_DATE);

    const totalSeconds = Math.floor(diffMs / 1000);
    const totalMinutes = Math.floor(totalSeconds / 60);
    const totalHours = Math.floor(totalMinutes / 60);
    const totalDays = Math.floor(totalHours / 24);

    // Calendar-accurate Years & Months
    let years = now.getFullYear() - START_DATE.getFullYear();
    let months = now.getMonth() - START_DATE.getMonth();
    let days = now.getDate() - START_DATE.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
      days += prevMonthDays;
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const weeks = Math.floor(days / 7);
    const remDays = days % 7;
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    const setEl = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val);
    };

    setEl("relYears", years);
    setEl("relMonths", months);
    setEl("relWeeks", weeks);
    setEl("relDays", remDays);
    setEl("relHours", hours);
    setEl("relMinutes", minutes);
    setEl("relSeconds", seconds);

    // Page 7 Keepsake Sync
    setEl("totalDaysCount", totalDays.toLocaleString());
    setEl("ksYears", years);
    setEl("ksMonths", months);
    setEl("ksWeeks", weeks);
    setEl("ksDays", remDays);

    // Annual Countdown to Next Dec 30
    let nextAnniv = new Date(now.getFullYear(), 11, 30, 0, 0, 0);
    if (now >= nextAnniv) {
      nextAnniv = new Date(now.getFullYear() + 1, 11, 30, 0, 0, 0);
    }
    const annDiff = Math.max(0, nextAnniv - now);
    const annSecTotal = Math.floor(annDiff / 1000);
    setEl("annDays", Math.floor(annSecTotal / 86400));
    setEl("annHours", Math.floor((annSecTotal % 86400) / 3600));
    setEl("annMinutes", Math.floor((annSecTotal % 3600) / 60));
    setEl("annSeconds", annSecTotal % 60);
  }

  updateTimers();
  setInterval(updateTimers, 1000);

  // =========================================================
  // 5. Page 1 Yes/No Interaction & 3-Second Interlude
  // =========================================================
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const puppySvg = document.getElementById("puppySvg");
  const kittenSvg = document.getElementById("kittenSvg");
  const teaseText = document.getElementById("teaseText");
  const interludeScreen = document.getElementById("interludeScreen");
  const interludeBarFill = document.getElementById("interludeBarFill");

  const teaseMessages = [
    "Are you sure Chaw? Look at the shy kitty! 🥺",
    "The Yes button is getting bigger for you! 💖",
    "No is shrinking away... tap Yes! 🌸",
    "Almost gone! Just click Yes already! 💕"
  ];
  let noClicks = 0;

  if (noBtn) {
    noBtn.addEventListener("click", () => {
      noClicks += 1;
      puppySvg.classList.add("hidden");
      kittenSvg.classList.remove("hidden");

      const yesScale = 1 + noClicks * 0.22;
      const noScale = Math.max(0, 1 - noClicks * 0.25);

      yesBtn.style.transform = `scale(${yesScale})`;
      teaseText.textContent = teaseMessages[Math.min(noClicks - 1, teaseMessages.length - 1)];

      if (noScale <= 0.05) {
        noBtn.classList.add("hidden");
      } else {
        noBtn.style.transform = `scale(${noScale})`;
      }
    });
  }

  if (yesBtn) {
    yesBtn.addEventListener("click", () => {
      interludeScreen.classList.add("active");
      interludeBarFill.style.transition = "none";
      interludeBarFill.style.width = "0%";
      void interludeBarFill.offsetWidth;
      requestAnimationFrame(() => {
        interludeBarFill.style.transition = "width 2.9s linear";
        interludeBarFill.style.width = "100%";
      });

      setTimeout(() => {
        interludeScreen.classList.remove("active");
        showScreen("page-2");
      }, 3000);
    });
  }

  // =========================================================
  // 6. Standard Back / Next Navigation Buttons
  // =========================================================
  document.querySelectorAll("[data-next]").forEach((btn) => {
    btn.addEventListener("click", () => showScreen(`page-${btn.dataset.next}`));
  });
  document.querySelectorAll("[data-prev]").forEach((btn) => {
    btn.addEventListener("click", () => showScreen(`page-${btn.dataset.prev}`));
  });

  // =========================================================
  // 7. Page 2: Unrolling Scroll & Falling Roses
  // =========================================================
  const scrollContainer = document.getElementById("scrollContainer");
  const roseFallLayer = document.getElementById("roseFallLayer");

  function spawnRoses() {
    if (!roseFallLayer) return;
    for (let i = 0; i < 16; i++) {
      const r = document.createElement("span");
      r.className = "ambient-heart";
      r.textContent = i % 2 === 0 ? "🌹" : "🌸";
      r.style.left = `${Math.random() * 94}%`;
      r.style.fontSize = "22px";
      const dur = 4 + Math.random() * 3;
      r.style.animationDuration = `${dur}s`;
      roseFallLayer.appendChild(r);
      setTimeout(() => r.remove(), dur * 1000);
    }
  }

  if (scrollContainer) {
    scrollContainer.addEventListener("click", () => {
      scrollContainer.classList.toggle("open");
      if (scrollContainer.classList.contains("open")) {
        spawnRoses();
      }
    });
  }

  // =========================================================
  // 8. Page 3: 3D Cartoon Gift Box & Lovebirds
  // =========================================================
  const giftBox3d = document.getElementById("giftBox3d");
  const lovebirdReveal = document.getElementById("lovebirdReveal");

  if (giftBox3d) {
    giftBox3d.addEventListener("click", () => {
      giftBox3d.classList.toggle("open");
      lovebirdReveal.classList.toggle("open");
    });
  }

  // =========================================================
  // 9. Page 4: Butterfly Line-by-Line Reveal
  // =========================================================
  const bflyLines = document.querySelectorAll("#butterflyLines .bfly-line");
  const replayButterflyBtn = document.getElementById("replayButterflyBtn");

  function triggerButterflyLines() {
    bflyLines.forEach((line) => line.classList.remove("visible"));
    bflyLines.forEach((line, idx) => {
      setTimeout(() => line.classList.add("visible"), 350 * (idx + 1));
    });
  }

  if (replayButterflyBtn) {
    replayButterflyBtn.addEventListener("click", triggerButterflyLines);
  }

  // =========================================================
  // 10. Page 5: Birdcage, Flying Bird & Curtain Pull
  // =========================================================
  const birdcage = document.getElementById("birdcage");
  const pullCord = document.getElementById("pullCord");
  const curtainPanel = document.getElementById("curtainPanel");

  if (birdcage) {
    birdcage.addEventListener("click", () => {
      birdcage.classList.add("opened");
      setTimeout(() => {
        pullCord.classList.add("pulled");
        curtainPanel.classList.add("dropped");
      }, 650);
    });
  }

  // =========================================================
  // 11. Page 6: Dim Room & Dual Corner Spotlights
  // =========================================================
  const spotlightRoom = document.getElementById("spotlightRoom");
  const spotlightSwitchBtn = document.getElementById("spotlightSwitchBtn");

  if (spotlightSwitchBtn) {
    spotlightSwitchBtn.addEventListener("click", () => {
      spotlightRoom.classList.toggle("lit");
      const isLit = spotlightRoom.classList.contains("lit");
      spotlightSwitchBtn.textContent = isLit ? "🌙 Dim Room" : "💡 Turn On Spotlights";
    });
  }

  // =========================================================
  // 12. Page 8: 10-Card Hanging Polaroid 3D Flip Memory Wall
  // =========================================================
  const polaroidData = [
  { img: "./images/1.jpg", caption: "#1  First", note: "Memory #1: At our first date, do you still remember it?" },
  { img: "./images/2.jpg", caption: "#2  Forever", note: "Memory #2: I,ve been thinking this is forever!" },
  { img: "./images/3.jpg", caption: "#3  Last", note: "Memory #3: If i knew that was our last dating out, I would never let you go." },
  { img: "./images/4.jpg", caption: "#4  Same", note: "Memory #4: You were holding my hand like you would never let me go." },
  { img: "./images/5.jpg", caption: "#5  Romantic", note: "Memory #5: Our sweet memory" },
  { img: "./images/6.jpg", caption: "#6  My favorite day", note: "Memory #6: I wouldn't it be the last birthday I celebrete for you." },
  { img: "./images/7.jpg", caption: "#7  How sweet it?", note: "Memory #7: I won't never forget it." },
  { img: "./images/8.jpg", caption: "#8  My truma", note: "Memory #8: Your tears are all up to me- my responsibilities and I feel pain too when I see you are crying." },
  { img: "./images/9.jpg", caption: "#9  I love it!!!", note: "Memory #9: I always want to see your adorable face." },
];

  const polaroidGrid = document.getElementById("polaroidGrid");
  if (polaroidGrid) {
    for (let i = 1; i <= 10; i++) {
  const item = polaroidData[i - 1] || {};
  const card = document.createElement("div");
  card.className = "polaroid-item";
  card.innerHTML = `
    <div class="polaroid-inner">
      <div class="polaroid-front">
        <div class="polaroid-photo-slot">
          <img src="${item.img}" alt="Memory ${i}">
        </div>
        <span class="polaroid-caption">${item.caption}</span>
      </div>
      <div class="polaroid-back">
        <p>${item.note}</p>
      </div>
    </div>
  `;
  card.addEventListener("click", () => card.classList.toggle("flipped"));
  polaroidGrid.appendChild(card);
}

  }

  // =========================================================
  // 13. Page 9: Starry Night Wishing Jar
  // =========================================================
  const wishes = [
    "Wish #1: ငယ်လေး ဘဝမှာစိတ်ရှုပ်စရာတွေကင်းပါစေ ✨",
    "Wish #2: စိတ်ချမ်းချမ်းသာသာနဲ့အိပ်စက်ပြီးနိုးထရပါစေ 🌟",
    "Wish #3: ကျန်းမာရေးလည်းကောင်းပြီးချစ်တဲ့သူနဲ့ အတူတူနေနိုင်ပါစေ 💖",
    "Wish #4: ပိုလှလာပြီးပိုလည်းအချစ်ခံရပါစေ 🌸",
    "Wish #5: ငယ်လေး အမြဲတမ်းပြုံးနေနိုင်ပါစေ 💫",
    "Wish #6: ငယ်လေးရဲ့ရည်မှန်းချက်တွေဆီ ခလုတ်မထိဆူးမငြိဘဲ လျောက်လှမ်းနိုင်ပါစေနော် 💍"
  ];
  const wishDisplayText = document.getElementById("wishDisplayText");

  document.querySelectorAll(".jar-star").forEach((starBtn) => {
    starBtn.addEventListener("click", () => {
      const idx = Number(starBtn.dataset.wish || 0);
      starBtn.classList.add("launched");
      if (wishDisplayText) {
        wishDisplayText.textContent = wishes[idx] || "xxx";
      }
    });
  });

  // =========================================================
  // 14. Page 10: Bow/Arrow, Heart, Tree & Proposal Finale
  // =========================================================
  const shootBowBtn = document.getElementById("shootBowBtn");
  const flyingArrow = document.getElementById("flyingArrow");
  const heart3d = document.getElementById("heart3d");
  const marryYesBtn = document.getElementById("marryYesBtn");
  const marryNoBtn = document.getElementById("marryNoBtn");
  const proposalCelebration = document.getElementById("proposalCelebration");
  const restartBtn = document.getElementById("restartBtn");

  if (shootBowBtn) {
    shootBowBtn.addEventListener("click", () => {
      flyingArrow.classList.add("shot");
      setTimeout(() => {
        heart3d.classList.add("struck");
        triggerFlowerBurst();
      }, 420);
    });
  }

  if (marryNoBtn) {
    const dodgeNo = () => {
      const rx = (Math.random() - 0.5) * 140;
      const ry = (Math.random() - 0.5) * 70;
      marryNoBtn.style.transform = `translate(${rx}px, ${ry}px)`;
    };
    marryNoBtn.addEventListener("mouseenter", dodgeNo);
    marryNoBtn.addEventListener("click", dodgeNo);
  }

  if (marryYesBtn) {
    marryYesBtn.addEventListener("click", () => {
      proposalCelebration.classList.remove("hidden");
      triggerFlowerBurst();
    });
  }

  if (restartBtn) {
    restartBtn.addEventListener("click", () => {
      enteredPin = "";
      renderPinBoxes();
      showScreen("screen-pin");
    });
  }
});