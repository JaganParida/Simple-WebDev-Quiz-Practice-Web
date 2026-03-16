// ==========================================
// 1. CUSTOM PROMPT SYSTEM
// ==========================================
const CustomPopup = {
  alert: (title, message) => {
    return new Promise((resolve) => {
      const backdrop = document.getElementById("system-modals");
      const alertBox = document.getElementById("modal-custom-alert");
      Array.from(backdrop.children).forEach((c) => c.classList.add("hidden"));
      document.getElementById("alert-title").innerText = title;
      document.getElementById("alert-message").innerText = message;
      backdrop.classList.remove("hidden");
      alertBox.classList.remove("hidden");
      document.getElementById("btn-alert-ok").onclick = () => {
        backdrop.classList.add("hidden");
        resolve();
      };
    });
  },
  confirm: (title, message) => {
    return new Promise((resolve) => {
      const backdrop = document.getElementById("system-modals");
      const confirmBox = document.getElementById("modal-custom-confirm");
      Array.from(backdrop.children).forEach((c) => c.classList.add("hidden"));
      document.getElementById("confirm-title").innerText = title;
      document.getElementById("confirm-message").innerText = message;
      backdrop.classList.remove("hidden");
      confirmBox.classList.remove("hidden");
      document.getElementById("btn-confirm-yes").onclick = () => {
        backdrop.classList.add("hidden");
        resolve(true);
      };
      document.getElementById("btn-confirm-no").onclick = () => {
        backdrop.classList.add("hidden");
        resolve(false);
      };
    });
  },
};

// ==========================================
// 2. GLOBAL STATE & FALLBACK GENERATOR
// ==========================================
const TOTAL_Q = 20;
const TIME_LIMIT = 600;

function generateFallbackPool() {
  const pool = [];
  for (let i = 0; i < 50; i++) {
    pool.push({
      question: `Fallback Question ${i + 1}: What is the primary advantage of concept X?`,
      options: [
        "Code reusability and fast iteration",
        "Code maintainability and data protection",
        "Faster execution time during compilation",
        "Direct access to memory allocation",
      ],
      correctIndex: 1,
      explanation:
        "This is a fallback explanation because questions.js was not loaded properly.",
    });
  }
  return pool;
}

let appState = {
  user: { name: "", reg: "" },
  quizData: [],
  qStates: [], // 'unanswered', 'correct', 'wrong'
  userSelections: [],
  currentIndex: 0,
  score: 0,
  warnings: 0,
  timerInterval: null,
  endTime: 0,
  isQuestionSubmitted: false,
};

const UI = {
  landing: document.getElementById("landing-page"),
  dashboard: document.getElementById("dashboard-page"),
  quizEnv: document.getElementById("quiz-environment"),
  modals: {
    bg: document.getElementById("system-modals"),
    reg: document.getElementById("modal-reg"),
    rules: document.getElementById("modal-rules"),
    results: document.getElementById("modal-results"),
  },
};

function switchView(viewId) {
  [UI.landing, UI.dashboard, UI.quizEnv].forEach((v) =>
    v.classList.add("hidden"),
  );
  document.getElementById(viewId).classList.remove("hidden");
}

function showSystemModal(modalEl) {
  UI.modals.bg.classList.remove("hidden");
  Array.from(UI.modals.bg.children).forEach((c) => c.classList.add("hidden"));
  modalEl.classList.remove("hidden");
}
function hideSystemModals() {
  UI.modals.bg.classList.add("hidden");
}

document.getElementById("btn-nav-leaderboard").onclick = () =>
  switchView("dashboard-page");
document.getElementById("btn-back-home").onclick = () =>
  switchView("landing-page");
document.getElementById("btn-hero-start").onclick = () =>
  showSystemModal(UI.modals.reg);
document
  .querySelectorAll(".btn-close-modals")
  .forEach((btn) => (btn.onclick = hideSystemModals));

document.getElementById("btn-proceed-rules").onclick = async () => {
  const name = document.getElementById("input-name").value.trim();
  const reg = document.getElementById("input-reg").value.trim();
  if (!name || !reg) {
    await CustomPopup.alert(
      "Input Required",
      "Please provide your Full Name and Registration ID.",
    );
    return;
  }
  appState.user = { name, reg };
  showSystemModal(UI.modals.rules);
};

// ==========================================
// 3. QUIZ LOGIC, SHUFFLING & RENDERING
// ==========================================
function shuffleQuestionOptions(questionObj) {
  const correctAnswerText = questionObj.options[questionObj.correctIndex];
  let shuffledOptions = [...questionObj.options];

  for (let i = shuffledOptions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledOptions[i], shuffledOptions[j]] = [
      shuffledOptions[j],
      shuffledOptions[i],
    ];
  }
  const newCorrectIndex = shuffledOptions.indexOf(correctAnswerText);
  return {
    ...questionObj,
    options: shuffledOptions,
    correctIndex: newCorrectIndex,
  };
}

document.getElementById("btn-start-quiz").onclick = async () => {
  hideSystemModals();
  switchView("quiz-environment");
  document.getElementById("quiz-active-user").innerText =
    `${appState.user.name} (${appState.user.reg})`;

  let activePool = [];
  if (
    typeof questionsDatabase !== "undefined" &&
    questionsDatabase.length >= TOTAL_Q
  ) {
    activePool = [...questionsDatabase];
  } else {
    console.warn(
      "questionsDatabase missing or has less than 20 questions. Using fallback.",
    );
    activePool = generateFallbackPool();
  }

  appState.quizData = activePool
    .sort(() => 0.5 - Math.random())
    .slice(0, TOTAL_Q)
    .map((q) => shuffleQuestionOptions(q));

  appState.qStates = new Array(TOTAL_Q).fill("unanswered");
  appState.userSelections = new Array(TOTAL_Q).fill(-1);
  appState.currentIndex = 0;
  appState.score = 0;
  appState.warnings = 0;

  try {
    if (document.documentElement.requestFullscreen)
      await document.documentElement.requestFullscreen();
  } catch (err) {}

  startTimer();
  renderSidebar();
  loadQuestion(0);

  document.addEventListener("visibilitychange", handleAntiCheat);
  document.addEventListener("fullscreenchange", handleAntiCheat);
};

document.getElementById("btn-fullscreen").onclick = async () => {
  if (!document.fullscreenElement) {
    await document.documentElement
      .requestFullscreen()
      .catch((err) => console.log(err));
  } else {
    await document.exitFullscreen();
  }
};

function renderSidebar() {
  const grid = document.getElementById("question-nav-grid");
  grid.innerHTML = "";
  for (let i = 0; i < TOTAL_Q; i++) {
    const btn = document.createElement("button");
    btn.className = "nav-box";
    btn.innerText = i + 1;

    if (appState.qStates[i] === "correct") btn.classList.add("correct");
    else if (appState.qStates[i] === "wrong") btn.classList.add("wrong");
    if (i === appState.currentIndex) btn.classList.add("current");

    btn.onclick = () => loadQuestion(i);
    grid.appendChild(btn);
  }
}

function loadQuestion(index) {
  appState.currentIndex = index;
  const qData = appState.quizData[index];
  const isAnswered = appState.qStates[index] !== "unanswered";
  appState.isQuestionSubmitted = isAnswered;

  document.getElementById("q-index").innerText = index + 1;
  document.getElementById("q-text").innerText = qData.question;

  // Manage Previous button state
  const prevBtn = document.getElementById("btn-prev-q");
  if (prevBtn) prevBtn.disabled = index === 0;

  const grid = document.getElementById("options-grid");
  grid.innerHTML = "";

  // Apply visual lock if answered
  if (isAnswered) grid.classList.add("answered");
  else grid.classList.remove("answered");

  qData.options.forEach((opt, idx) => {
    const div = document.createElement("div");
    div.className = "option-card";

    if (isAnswered) {
      if (idx === qData.correctIndex) {
        div.classList.add("show-correct");
      }
      if (appState.userSelections[index] === idx) {
        div.classList.add("selected");
        if (idx !== qData.correctIndex) div.classList.add("show-wrong");
      }
    } else {
      if (appState.userSelections[index] === idx) div.classList.add("selected");
    }

    div.innerHTML = `<div class="radio-circle"></div> <span class="opt-text"></span>`;
    div.querySelector(".opt-text").textContent = opt; // Safe from HTML injection
    div.onclick = () => selectOption(idx, div);
    grid.appendChild(div);
  });

  const btnSubmit = document.getElementById("btn-submit-answer");
  const btnNext = document.getElementById("btn-next-q");
  const expBox = document.getElementById("explanation-box");

  if (isAnswered) {
    showExplanation(qData, appState.qStates[index] === "correct");
    btnSubmit.disabled = true;
    btnSubmit.innerText = "Submitted";
    btnNext.innerText = index === TOTAL_Q - 1 ? "Finish" : "Next";
    btnNext.disabled = false;
  } else {
    expBox.classList.add("hidden");
    btnSubmit.disabled = appState.userSelections[index] === -1;
    btnSubmit.innerText = "Submit";
    btnNext.innerText = "Next";
    btnNext.disabled = true;
  }

  renderSidebar();
}

function selectOption(idx, element) {
  if (appState.isQuestionSubmitted) return;

  appState.userSelections[appState.currentIndex] = idx;

  document
    .querySelectorAll(".option-card")
    .forEach((c) => c.classList.remove("selected"));
  element.classList.add("selected");

  document.getElementById("btn-submit-answer").disabled = false;
}

document.getElementById("btn-submit-answer").onclick = () => {
  const idx = appState.currentIndex;
  const qData = appState.quizData[idx];
  const selected = appState.userSelections[idx];

  appState.isQuestionSubmitted = true;
  const isCorrect = selected === qData.correctIndex;

  if (isCorrect) appState.score++;
  appState.qStates[idx] = isCorrect ? "correct" : "wrong";

  showExplanation(qData, isCorrect);
  renderSidebar();

  document.getElementById("btn-submit-answer").disabled = true;
  document.getElementById("btn-submit-answer").innerText = "Submitted";

  const btnNext = document.getElementById("btn-next-q");
  btnNext.disabled = false;
  if (idx === TOTAL_Q - 1) btnNext.innerText = "Finish";

  // Lock options visually dynamically
  const grid = document.getElementById("options-grid");
  grid.classList.add("answered");

  const cards = document.querySelectorAll(".option-card");
  cards[qData.correctIndex].classList.add("show-correct");

  if (!isCorrect && selected !== -1) {
    cards[selected].classList.add("show-wrong");
  }
};

function showExplanation(qData, isCorrect) {
  const box = document.getElementById("explanation-box");
  const feedback = document.getElementById("feedback-text");

  box.classList.remove("hidden");
  document.getElementById("explanation-text").innerText = qData.explanation;

  if (isCorrect) {
    feedback.innerText = "Your submitted response was correct.";
    feedback.className = "mb-2 text-primary font-bold";
  } else {
    feedback.innerText = "Your submitted response was incorrect.";
    feedback.className = "mb-2 text-danger font-bold";
  }
}

// Previous Button Action
document.getElementById("btn-prev-q").onclick = () => {
  if (appState.currentIndex > 0) {
    loadQuestion(appState.currentIndex - 1);
  }
};

document.getElementById("btn-next-q").onclick = () => {
  if (appState.currentIndex < TOTAL_Q - 1) {
    loadQuestion(appState.currentIndex + 1);
  } else {
    finalizeQuiz("Evaluation completed successfully.");
  }
};

// ==========================================
// 4. TIMER, ANTI-CHEAT & FINALIZATION
// ==========================================
function startTimer() {
  appState.endTime = Date.now() + TIME_LIMIT * 1000;
  const display = document.getElementById("time-left");

  appState.timerInterval = setInterval(() => {
    const rem = Math.max(0, Math.floor((appState.endTime - Date.now()) / 1000));
    let m = Math.floor(rem / 60),
      s = rem % 60;
    display.innerText = `${m}:${s < 10 ? "0" : ""}${s}`;

    if (rem <= 60) display.style.color = "var(--danger)";
    if (rem <= 0) finalizeQuiz("Time limit reached.");
  }, 1000);
}

async function handleAntiCheat() {
  if (document.hidden || !document.fullscreenElement) {
    appState.warnings++;
    document.getElementById("warning-tracker").classList.remove("hidden");
    document.getElementById("warning-count").innerText = appState.warnings;

    if (appState.warnings >= 3) {
      await CustomPopup.alert(
        "Session Terminated",
        "Maximum security violations reached.",
      );
      finalizeQuiz("Terminated due to policy violations.");
    } else {
      await CustomPopup.alert(
        "Violation Detected",
        `Please remain in full-screen. Warning ${appState.warnings} of 3.`,
      );
    }
  }
}

document.getElementById("btn-leave-quiz").onclick = async () => {
  const isSure = await CustomPopup.confirm(
    "Abort Session?",
    "WARNING: Leaving now will forfeit the exam.",
  );
  if (isSure) {
    appState.score = 0;
    finalizeQuiz("Session Aborted.");
  }
};

function finalizeQuiz(feedbackMsg) {
  clearInterval(appState.timerInterval);
  document.removeEventListener("visibilitychange", handleAntiCheat);
  document.removeEventListener("fullscreenchange", handleAntiCheat);
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});

  const status =
    feedbackMsg.includes("Terminated") || feedbackMsg.includes("Aborted")
      ? "Failed"
      : "Completed";
  saveToLeaderboard(appState.score, status);

  document.getElementById("final-score").innerText = appState.score;
  document.getElementById("result-feedback").innerText = feedbackMsg;
  showSystemModal(UI.modals.results);
}

document.getElementById("btn-close-results").onclick = () => {
  hideSystemModals();
  switchView("dashboard-page");
};

// ==========================================
// 5. LEADERBOARD SYSTEM
// ==========================================
function getLeaderboard() {
  return JSON.parse(localStorage.getItem("nexFlowLeader") || "[]");
}
function saveToLeaderboard(score, status) {
  const lb = getLeaderboard();
  lb.push({
    name: appState.user.name,
    reg: appState.user.reg,
    date: new Date().toLocaleDateString(),
    score,
    status,
  });
  lb.sort((a, b) => b.score - a.score);
  localStorage.setItem("nexFlowLeader", JSON.stringify(lb));
  refreshLeaderboardUI();
}

function refreshLeaderboardUI() {
  const top20 = getLeaderboard().slice(0, 20);
  const tbody = document.getElementById("leaderboard-body");
  tbody.innerHTML = "";
  if (!top20.length) {
    tbody.innerHTML = `<tr><td colspan="6" class="text-center text-muted">No evaluations recorded.</td></tr>`;
    return;
  }

  top20.forEach((entry, idx) => {
    let tagColor =
      entry.status === "Completed" ? "var(--primary)" : "var(--danger)";
    let tagBg =
      entry.status === "Completed"
        ? "var(--primary-bg)"
        : "rgba(239,68,68,0.1)";
    tbody.insertAdjacentHTML(
      "beforeend",
      `
      <tr>
          <td><span class="font-bold" style="color: ${idx === 0 ? "var(--primary)" : "inherit"}">${idx + 1}</span></td>
          <td class="font-bold">${entry.name}</td>
          <td class="mono text-muted">${entry.reg}</td>
          <td class="text-muted">${entry.date}</td>
          <td class="text-primary font-bold mono">${entry.score} / ${TOTAL_Q}</td>
          <td><span style="background:${tagBg}; color:${tagColor}; padding: 4px 10px; border-radius:4px; font-weight:bold; font-size:0.8rem;">${entry.status}</span></td>
      </tr>
    `,
    );
  });
}
refreshLeaderboardUI();
