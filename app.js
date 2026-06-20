/**
 * ==========================================================================
 * Virginia Satir Communication Style Test - Application Script
 * ==========================================================================
 */

// Style Profile Mapping Definitions
const styleProfiles = {
  placating: {
    name: "討好型 🙇‍♂️",
    badgeClass: "placating",
    strengths: "體貼、善解人意、高度利他、追求和諧、擁有極強的同理心。在小組或朋友圈中是極佳的黏著劑，懂得傾聽，樂於協助他人，能為團體創造友善溫馨的氣氛。",
    blindspots: "過度忽視自我的真實需求與感受，習慣壓抑內心的憤怒、委屈或悲傷。長期下來容易感到心力交瘁，或在內心累積對他人的怨氣。有時會被他人視為缺乏主見、軟弱或過度討好。",
    growth: "學習勇敢地說「不」。在答應他人要求前，給自己五秒鐘的呼吸時間，先詢問自己的內心：「我現在有餘力嗎？這真的是我想要的嗎？」練習理解並相信：你的內在價值並不取決於別人是否對你滿意。"
  },
  blaming: {
    name: "指責型 👉",
    badgeClass: "blaming",
    strengths: "有決斷力、領導力、能敏銳看清事情客觀上的缺失，並勇於指正問題。具有清晰的自我邊界，不易受他人情勒或欺負。在團體遭遇瓶頸時，能強硬帶領小組破局。",
    blindspots: "容易忽視他人的感受與尊嚴，將內在的不安與焦慮轉化為挑釁與怪罪。容易引起周遭人際關係的緊張、對立或疏離，讓身邊的人感到被否定或畏懼，表面強硬但內心其實常感到孤單。",
    growth: "在開口指責他人前先深呼吸，將焦點從「都是你的錯」移開。嘗試以『我』訊息來表達自己內心的脆弱，例如說「我其實感到很焦慮/擔心」，而非「你每次都把事情搞砸」，建立有溫度的溝通。"
  },
  superReasonable: {
    name: "超理智型 🧊",
    badgeClass: "super-reasonable",
    strengths: "理智冷靜、邏輯思維強大、分析能力優異、高度客觀且解決問題導向。在團體陷入混亂或情緒風暴時，能夠排除情緒干擾，提供極其精準、結構化的分析與執行計畫。",
    blindspots: "容易同時忽略自己與他人的情感與感受，僅關注「情境」與「事實」。這會在友情或親密關係中造成距離感，使旁人覺得你冰冷、沒有溫度，難以與人建立深刻的心靈連結。",
    growth: "允許自己與他人有脆弱、感性或甚至「不合邏輯」的時刻。試著在溝通中加入感性的表達，例如在朋友抱怨時，先給予情感共鳴（如「聽到你這麼說，我能感覺到你的無助」），而非直接給予冷冰冰的客觀建議。"
  },
  irrelevant: {
    name: "打岔型 🤪",
    badgeClass: "irrelevant",
    strengths: "幽默風趣、思維靈活、充滿創意與彈性、是舒緩氣氛與化解僵局的能手。在團隊氣氛沉重或發生激烈衝突時，擅長以無厘頭或幽默的方式迅速化解緊繃氣氛。",
    blindspots: "習慣性忽視自己、他人與當下的情境。遇到需要認真討論或面對衝突的時刻，往往採取搞笑、裝傻或轉移話題來逃避，這會讓人覺得你不夠成熟、不負責任、或缺乏安全感。",
    growth: "練習「留在當下」。當感覺到氣氛沉重或發生衝突、想開玩笑轉移話題時，試著把注意力放在自己的腳底，讓自己定錨在現場。靜下心來聽完大家的發言，並坦承自己的焦慮與不安，不再逃避嚴肅時刻。"
  }
};

// Application State Variables
let nickname = "";
let currentQuestionIndex = 0;
let answers = []; // Will store selected style string per question, sized dynamically
let preparedQuestions = []; // Questions array with randomized option order per session
let studentRecords = []; // Loaded from local storage

// DOM Elements
const screenWelcome = document.getElementById("screen-welcome");
const screenQuiz = document.getElementById("screen-quiz");
const screenResults = document.getElementById("screen-results");
const screenTeacher = document.getElementById("screen-teacher");

const inputNickname = document.getElementById("student-nickname");
const errorNickname = document.getElementById("nickname-error");
const btnStart = document.getElementById("btn-start");

const tagCategory = document.getElementById("current-category");
const txtQuestionProgress = document.getElementById("question-progress");
const barProgress = document.getElementById("progress-indicator");
const txtQuestion = document.getElementById("question-text");
const listOptions = document.getElementById("options-list");
const btnBack = document.getElementById("btn-back");

const txtResultNickname = document.getElementById("result-nickname");
const badgeDominant = document.getElementById("dominant-badge");
const radarSvg = document.getElementById("radar-chart-svg");
const listBarCharts = document.getElementById("bar-charts-list");
const displayShareCode = document.getElementById("share-code-display");
const btnCopyCode = document.getElementById("btn-copy-code");
const copySuccess = document.getElementById("copy-success");

const txtStrengths = document.getElementById("style-strengths");
const txtBlindspots = document.getElementById("style-blindspots");
const txtGrowth = document.getElementById("style-growth");
const btnRestart = document.getElementById("btn-restart");

const btnThemeToggle = document.getElementById("theme-toggle");

// Teacher Mode DOM Elements
const btnAdminTrigger = document.getElementById("admin-trigger");
const btnFooterAdminLink = document.getElementById("footer-admin-link");
const modalPasscode = document.getElementById("modal-passcode");
const inputPasscode = document.getElementById("teacher-password");
const errorPasscode = document.getElementById("passcode-error");
const btnPasscodeCancel = document.getElementById("btn-passcode-cancel");
const btnPasscodeSubmit = document.getElementById("btn-passcode-submit");

const btnExitTeacher = document.getElementById("btn-exit-teacher");
const inputSearch = document.getElementById("teacher-search");
const btnImportTrigger = document.getElementById("btn-import-trigger");
const btnExportCSV = document.getElementById("btn-export-csv");
const btnClearAll = document.getElementById("btn-clear-all");
const tableBody = document.getElementById("student-table-body");

const modalImport = document.getElementById("modal-import");
const inputImportCode = document.getElementById("import-code-input");
const errorImport = document.getElementById("import-error");
const btnImportCancel = document.getElementById("btn-import-cancel");
const btnImportSubmit = document.getElementById("btn-import-submit");

// ==========================================================================
// Initialization & Event Listeners
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  // Initialize Theme
  const savedTheme = localStorage.getItem("theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);

  loadRecords();
  
  // Theme Toggle listener
  btnThemeToggle.addEventListener("click", toggleTheme);
  
  // Start test
  btnStart.addEventListener("click", startQuiz);
  inputNickname.addEventListener("keypress", (e) => {
    if (e.key === "Enter") startQuiz();
  });
  
  // Quiz navigation
  btnBack.addEventListener("click", handlePreviousQuestion);
  
  // Result screen actions
  btnRestart.addEventListener("click", restartApp);
  btnCopyCode.addEventListener("click", copyShareCode);
  
  // Teacher Mode triggers
  btnAdminTrigger.addEventListener("click", openPasscodeModal);
  btnFooterAdminLink.addEventListener("click", openPasscodeModal);
  btnPasscodeCancel.addEventListener("click", closePasscodeModal);
  btnPasscodeSubmit.addEventListener("click", verifyPasscode);
  inputPasscode.addEventListener("keypress", (e) => {
    if (e.key === "Enter") verifyPasscode();
  });
  
  btnExitTeacher.addEventListener("click", () => {
    switchScreen("welcome");
  });
  
  // Teacher Operations
  inputSearch.addEventListener("input", renderStudentTable);
  btnImportTrigger.addEventListener("click", openImportModal);
  btnImportCancel.addEventListener("click", closeImportModal);
  btnImportSubmit.addEventListener("click", submitImportCode);
  btnExportCSV.addEventListener("click", exportToCSV);
  btnClearAll.addEventListener("click", clearAllData);
  
  // Clean error messages on input
  inputNickname.addEventListener("input", () => {
    errorNickname.style.display = "none";
  });
  inputPasscode.addEventListener("input", () => {
    errorPasscode.style.display = "none";
  });
  inputImportCode.addEventListener("input", () => {
    errorImport.style.display = "none";
  });
});

// ==========================================================================
// Navigation & Screen Control
// ==========================================================================
function switchScreen(screenName) {
  // Hide all screens
  screenWelcome.classList.remove("active");
  screenQuiz.classList.remove("active");
  screenResults.classList.remove("active");
  screenTeacher.classList.remove("active");
  
  // Show target
  if (screenName === "welcome") {
    screenWelcome.classList.add("active");
  } else if (screenName === "quiz") {
    screenQuiz.classList.add("active");
  } else if (screenName === "results") {
    screenResults.classList.add("active");
  } else if (screenName === "teacher") {
    screenTeacher.classList.add("active");
    renderStudentTable();
  }
}

// Helper to shuffle array in place
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Prepare questions for session: Shuffling the options of each question to reduce bias
function prepareSessionQuestions() {
  if (typeof questions === "undefined") {
    console.error("Questions database is not loaded.");
    return;
  }
  
  preparedQuestions = questions.map(q => {
    // Clone question and shuffle its options
    const clonedOptions = JSON.parse(JSON.stringify(q.options));
    return {
      ...q,
      options: shuffleArray(clonedOptions)
    };
  });
}

// ==========================================================================
// Quiz Flow Logic
// ==========================================================================
function startQuiz() {
  nickname = inputNickname.value.trim();
  if (!nickname) {
    errorNickname.style.display = "block";
    inputNickname.focus();
    return;
  }
  
  // Initialize state
  currentQuestionIndex = 0;
  prepareSessionQuestions();
  answers = new Array(preparedQuestions.length).fill(null);
  
  switchScreen("quiz");
  renderQuestion();
}

function renderQuestion() {
  const q = preparedQuestions[currentQuestionIndex];
  
  // Header details
  tagCategory.innerText = `📂 分類：${q.categoryName}`;
  txtQuestionProgress.innerText = `第 ${currentQuestionIndex + 1} / ${preparedQuestions.length} 題`;
  
  // Progress Bar
  const progressPercent = ((currentQuestionIndex + 1) / preparedQuestions.length) * 100;
  barProgress.style.width = `${progressPercent}%`;
  
  // Question text
  txtQuestion.innerText = q.text;
  
  // Options
  listOptions.innerHTML = "";
  q.options.forEach((opt, index) => {
    const letter = String.fromCharCode(65 + index); // A, B, C, D
    const optionCard = document.createElement("button");
    optionCard.className = "option-card btn-secondary";
    
    // Check if this option was already selected (e.g. user went back)
    if (answers[currentQuestionIndex] === opt.style) {
      optionCard.classList.add("selected");
    }
    
    optionCard.innerHTML = `
      <span class="option-letter">${letter}</span>
      <span class="option-text">${escapeHTML(opt.text)}</span>
    `;
    
    optionCard.addEventListener("click", () => handleOptionSelection(opt.style));
    listOptions.appendChild(optionCard);
  });
  
  // Hide Back button on the first question
  if (currentQuestionIndex === 0) {
    btnBack.style.visibility = "hidden";
  } else {
    btnBack.style.visibility = "visible";
  }
}

function handleOptionSelection(selectedStyle) {
  // Store answer
  answers[currentQuestionIndex] = selectedStyle;
  
  // Mark UI selected state
  const cards = listOptions.querySelectorAll(".option-card");
  cards.forEach(card => card.classList.remove("selected"));
  
  // Find card that was clicked and add selected class
  const clickedCardIndex = preparedQuestions[currentQuestionIndex].options.findIndex(o => o.style === selectedStyle);
  if (clickedCardIndex !== -1 && cards[clickedCardIndex]) {
    cards[clickedCardIndex].classList.add("selected");
  }

  // Smooth delay transition to next question
  setTimeout(() => {
    if (currentQuestionIndex < preparedQuestions.length - 1) {
      currentQuestionIndex++;
      renderQuestion();
    } else {
      processQuizCompletion();
    }
  }, 250);
}

function handlePreviousQuestion() {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    renderQuestion();
  }
}

// ==========================================================================
// Score Calculation & Results rendering
// ==========================================================================
function processQuizCompletion() {
  // Count scores
  const scores = {
    placating: 0,
    blaming: 0,
    superReasonable: 0,
    irrelevant: 0
  };
  
  answers.forEach(style => {
    if (scores.hasOwnProperty(style)) {
      scores[style]++;
    }
  });
  
  // Determine dominant style
  let dominant = "placating";
  let maxScore = -1;
  
  for (const style in scores) {
    if (scores[style] > maxScore) {
      maxScore = scores[style];
      dominant = style;
    }
  }
  
  // Save result
  const record = {
    nickname: nickname,
    timestamp: new Date().toISOString(),
    results: scores,
    dominant: dominant
  };
  
  saveRecord(record);
  
  // Render results
  renderResultsScreen(record);
}

function renderResultsScreen(record) {
  switchScreen("results");
  
  txtResultNickname.innerText = record.nickname;
  
  const profile = styleProfiles[record.dominant] || styleProfiles.placating;
  badgeDominant.innerText = profile.name;
  
  // Re-apply style class to badge
  badgeDominant.className = "results-badge " + profile.badgeClass;
  
  // Render analysis texts
  txtStrengths.innerText = profile.strengths;
  txtBlindspots.innerText = profile.blindspots;
  txtGrowth.innerText = profile.growth;
  
  // Generate and render Radar Chart SVG
  drawRadarChart(record.results);
  
  // Render horizontal bar charts
  renderBarCharts(record.results);
  
  // Generate Share Code
  const shareCode = generateShareCodeString(record);
  displayShareCode.innerText = shareCode;
  
  // Scroll results into view smoothly
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderBarCharts(scores) {
  listBarCharts.innerHTML = "";
  
  const totalQuestions = preparedQuestions.length;
  const styleDisplayNames = {
    placating: "討好型 🙇‍♂️",
    blaming: "指責型 👉",
    superReasonable: "超理智型 🧊",
    irrelevant: "打岔型 🤪"
  };
  
  for (const style in scores) {
    const score = scores[style];
    const percentage = Math.round((score / totalQuestions) * 100);
    
    const barItem = document.createElement("div");
    barItem.className = `bar-chart-item bar-bg-${style}`;
    barItem.innerHTML = `
      <div class="bar-info">
        <span class="bar-label"><span class="bar-dot"></span>${styleDisplayNames[style]}</span>
        <span>${score} 題 (${percentage}%)</span>
      </div>
      <div class="bar-track">
        <div class="bar-fill bar-fill-${style}" style="width: 0%;"></div>
      </div>
    `;
    
    listBarCharts.appendChild(barItem);
    
    // Animate fill bar in next frame
    setTimeout(() => {
      const fillBar = barItem.querySelector(`.bar-fill-${style}`);
      if (fillBar) fillBar.style.width = `${percentage}%`;
    }, 100);
  }
}

// Drawing custom vector SVG Radar Chart programmatically
function drawRadarChart(scores) {
  const cx = 100;
  const cy = 100;
  const maxR = 75; // Maximum radius
  
  const axes = [
    { key: 'placating', label: '討好型', angle: 0 },
    { key: 'blaming', label: '指責型', angle: 90 },
    { key: 'superReasonable', label: '超理智', angle: 180 },
    { key: 'irrelevant', label: '打岔型', angle: 270 }
  ];
  
  // SVG Header with styles
  let svgContent = `
    <!-- Grid Circles -->
    <circle cx="${cx}" cy="${cy}" r="${maxR * 0.25}" fill="none" stroke="var(--radar-grid-light)" stroke-width="1" />
    <circle cx="${cx}" cy="${cy}" r="${maxR * 0.50}" fill="none" stroke="var(--radar-grid-light)" stroke-width="1" />
    <circle cx="${cx}" cy="${cy}" r="${maxR * 0.75}" fill="none" stroke="var(--radar-grid-light)" stroke-width="1" />
    <circle cx="${cx}" cy="${cy}" r="${maxR}" fill="none" stroke="var(--radar-grid-strong)" stroke-width="1" />
    
    <!-- Grid Lines (Cross) -->
    <line x1="${cx}" y1="${cy - maxR}" x2="${cx}" y2="${cy + maxR}" stroke="var(--radar-grid)" stroke-width="1" />
    <line x1="${cx - maxR}" y1="${cy}" x2="${cx + maxR}" y2="${cy}" stroke="var(--radar-grid)" stroke-width="1" />
  `;
  
  // Calculate points for the student polygon
  const points = [];
  axes.forEach(axis => {
    // Score normalization
    const scoreVal = scores[axis.key] || 0;
    const r = Math.min(preparedQuestions.length, scoreVal) / preparedQuestions.length * maxR;
    
    // Radians
    const rad = (axis.angle - 90) * Math.PI / 180;
    const px = cx + r * Math.cos(rad);
    const py = cy + r * Math.sin(rad);
    points.push({ x: px, y: py });
  });
  
  // Draw polygon representing student scores
  const polygonPointsStr = points.map(p => `${p.x},${p.y}`).join(' ');
  svgContent += `
    <polygon points="${polygonPointsStr}" fill="rgba(139, 92, 246, 0.25)" stroke="url(#radar-border-gradient)" stroke-width="2.5" />
  `;
  
  // Add interactive dots at vertices
  const styleColors = {
    placating: 'var(--color-placating)',
    blaming: 'var(--color-blaming)',
    superReasonable: 'var(--color-super-reasonable)',
    irrelevant: 'var(--color-irrelevant)'
  };
  
  points.forEach((p, idx) => {
    const key = axes[idx].key;
    const color = styleColors[key];
    svgContent += `<circle cx="${p.x}" cy="${p.y}" r="4" fill="${color}" stroke="#fff" stroke-width="1" />`;
  });
  
  // Add labels text
  axes.forEach((axis, idx) => {
    const rad = (axis.angle - 90) * Math.PI / 180;
    // Push labels slightly outwards from the axes ends
    const textDist = maxR + 15;
    const tx = cx + textDist * Math.cos(rad);
    const ty = cy + textDist * Math.sin(rad) + 4; // Adjust vertical centering
    
    let textAnchor = 'middle';
    if (axis.angle === 90) textAnchor = 'start';
    if (axis.angle === 270) textAnchor = 'end';
    
    const color = styleColors[axis.key];
    svgContent += `
      <text x="${tx}" y="${ty}" fill="${color}" font-size="9" font-weight="700" text-anchor="${textAnchor}" font-family="var(--font-sans)">
        ${axis.label}
      </text>
    `;
  });
  
  // Wrap up with gradients definition
  radarSvg.innerHTML = `
    <defs>
      <linearGradient id="radar-border-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="var(--accent-purple)" />
        <stop offset="100%" stop-color="var(--accent-pink)" />
      </linearGradient>
    </defs>
    ${svgContent}
  `;
}

function restartApp() {
  inputNickname.value = "";
  switchScreen("welcome");
  // Clean fields
  answers.fill(null);
  nickname = "";
  copySuccess.style.display = "none";
}

// ==========================================================================
// Share Code String Compression (Unicode-safe Base64)
// ==========================================================================
function generateShareCodeString(record) {
  const compactObj = {
    n: record.nickname,
    t: new Date(record.timestamp).getTime(),
    s: {
      p: record.results.placating,
      b: record.results.blaming,
      s: record.results.superReasonable,
      i: record.results.irrelevant
    },
    d: record.dominant
  };
  
  try {
    const jsonStr = JSON.stringify(compactObj);
    // Escape unicode characters to make Base64 conversion safe
    return btoa(unescape(encodeURIComponent(jsonStr)));
  } catch (err) {
    console.error("Failed to generate share code:", err);
    return "Error-Code";
  }
}

function decodeShareCodeString(codeStr) {
  try {
    const decodedStr = decodeURIComponent(escape(atob(codeStr)));
    const compactObj = JSON.parse(decodedStr);
    
    // Verify properties
    if (!compactObj.n || !compactObj.s) {
      return null;
    }
    
    return {
      nickname: compactObj.n,
      timestamp: compactObj.t ? new Date(compactObj.t).toISOString() : new Date().toISOString(),
      results: {
        placating: compactObj.s.p || 0,
        blaming: compactObj.s.b || 0,
        superReasonable: compactObj.s.s || 0,
        irrelevant: compactObj.s.i || 0
      },
      dominant: compactObj.d || "placating"
    };
  } catch (err) {
    console.error("Failed to decode share code:", err);
    return null;
  }
}

function copyShareCode() {
  const textToCopy = displayShareCode.innerText;
  navigator.clipboard.writeText(textToCopy).then(() => {
    copySuccess.style.display = "inline";
    setTimeout(() => {
      copySuccess.style.display = "none";
    }, 3000);
  }).catch(err => {
    console.error("Clipboard copy failed:", err);
    // Fallback: select text manually
    const range = document.createRange();
    range.selectNode(displayShareCode);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
  });
}

// ==========================================================================
// Local Storage Persistence
// ==========================================================================
function loadRecords() {
  try {
    const localData = localStorage.getItem("SATIR_TEST_STUDENTS");
    if (localData) {
      studentRecords = JSON.parse(localData);
      // Sort: newer first
      studentRecords.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    }
  } catch (err) {
    console.error("Failed to load records from localStorage:", err);
    studentRecords = [];
  }
}

function saveRecord(record) {
  loadRecords(); // Re-read database to get current ones
  
  // Avoid duplicate submissions of the exact same nickname within a short time
  const index = studentRecords.findIndex(r => r.nickname === record.nickname);
  if (index !== -1) {
    // Update existing student score to avoid flooding the list
    studentRecords[index] = record;
  } else {
    // Add new
    studentRecords.push(record);
  }
  
  try {
    localStorage.setItem("SATIR_TEST_STUDENTS", JSON.stringify(studentRecords));
  } catch (err) {
    console.error("Failed to save record to localStorage:", err);
  }
}

// ==========================================================================
// Teacher Mode - Security & Access
// ==========================================================================
function openPasscodeModal() {
  modalPasscode.classList.add("active");
  inputPasscode.value = "";
  errorPasscode.style.display = "none";
  setTimeout(() => inputPasscode.focus(), 100);
}

function closePasscodeModal() {
  modalPasscode.classList.remove("active");
}

function verifyPasscode() {
  const code = inputPasscode.value.trim();
  if (code === "0515") {
    closePasscodeModal();
    switchScreen("teacher");
  } else {
    errorPasscode.style.display = "block";
    inputPasscode.focus();
    inputPasscode.select();
  }
}

// ==========================================================================
// Teacher Mode - Dashboard Operations
// ==========================================================================
function renderStudentTable() {
  tableBody.innerHTML = "";
  loadRecords();
  
  const searchVal = inputSearch.value.trim().toLowerCase();
  
  // Filter student records by search query
  const filtered = studentRecords.filter(r => 
    r.nickname.toLowerCase().includes(searchVal) ||
    styleProfiles[r.dominant]?.name.includes(searchVal)
  );
  
  if (filtered.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="6" class="empty-state">
          <div class="empty-state-icon">📂</div>
          <p>${searchVal ? '找不到符合搜尋條件的學生' : '目前尚無施測紀錄。您可以讓學生在此設備進行測驗，或是匯入學生的測驗代碼。'}</p>
        </td>
      </tr>
    `;
    return;
  }
  
  filtered.forEach((record, index) => {
    const row = document.createElement("tr");
    const formattedDate = formatDateTime(record.timestamp);
    const styleProfile = styleProfiles[record.dominant] || { name: record.dominant, badgeClass: "placating" };
    
    // Detailed breakdown
    const p = record.results.placating || 0;
    const b = record.results.blaming || 0;
    const s = record.results.superReasonable || 0;
    const i = record.results.irrelevant || 0;
    
    row.innerHTML = `
      <td>${index + 1}</td>
      <td class="student-cell-nickname">${escapeHTML(record.nickname)}</td>
      <td style="font-size: 0.8rem; color: var(--text-secondary);">${formattedDate}</td>
      <td>
        <span class="badge-cell badge-${styleProfile.badgeClass}">
          ${styleProfile.name}
        </span>
      </td>
      <td>
        <div class="scores-breakdown-mini">
          <span class="score-tag p">討好: ${p}</span>
          <span class="score-tag b">指責: ${b}</span>
          <span class="score-tag s">超理智: ${s}</span>
          <span class="score-tag i">打岔: ${i}</span>
        </div>
      </td>
      <td>
        <button class="btn btn-secondary btn-danger" style="padding: 0.3rem 0.6rem; font-size: 0.75rem;" onclick="deleteSingleRecord('${record.nickname}')">
          刪除
        </button>
      </td>
    `;
    
    tableBody.appendChild(row);
  });
}

// Make delete record global so inline onclick can fire
window.deleteSingleRecord = function(nicknameToDelete) {
  if (confirm(`您確定要刪除「${nicknameToDelete}」的測驗紀錄嗎？此動作不可復原。`)) {
    loadRecords();
    studentRecords = studentRecords.filter(r => r.nickname !== nicknameToDelete);
    try {
      localStorage.setItem("SATIR_TEST_STUDENTS", JSON.stringify(studentRecords));
      renderStudentTable();
    } catch (err) {
      console.error(err);
    }
  }
};

function clearAllData() {
  if (confirm("⚠️ 注意！您確定要清空所有的學生測驗紀錄嗎？此動作將刪除本機端上所有學生的成績，且無法復原。")) {
    try {
      localStorage.removeItem("SATIR_TEST_STUDENTS");
      studentRecords = [];
      renderStudentTable();
    } catch (err) {
      console.error(err);
    }
  }
}

// Import Share Code
function openImportModal() {
  modalImport.classList.add("active");
  inputImportCode.value = "";
  errorImport.style.display = "none";
  setTimeout(() => inputImportCode.focus(), 100);
}

function closeImportModal() {
  modalImport.classList.remove("active");
}

function submitImportCode() {
  const code = inputImportCode.value.trim();
  if (!code) {
    errorImport.style.display = "block";
    errorImport.innerText = "請輸入代碼";
    return;
  }
  
  const decodedRecord = decodeShareCodeString(code);
  if (!decodedRecord) {
    errorImport.style.display = "block";
    errorImport.innerText = "無效或毀損的分享代碼，請確認是否複製完整。";
    return;
  }
  
  // Save to records
  saveRecord(decodedRecord);
  closeImportModal();
  renderStudentTable();
  alert(`成功匯入學生「${decodedRecord.nickname}」的測驗紀錄！`);
}

// Export to Excel-compatible CSV with UTF-8 BOM
function exportToCSV() {
  loadRecords();
  if (studentRecords.length === 0) {
    alert("目前沒有任何學生紀錄可供匯出。");
    return;
  }
  
  // Column definitions
  let csvContent = "序號,學生暱稱,測驗時間,主導溝通風格,討好型分數,指責型分數,超理智型分數,打岔型分數\n";
  
  studentRecords.forEach((r, idx) => {
    const formattedDate = formatDateTime(r.timestamp);
    const styleProfile = styleProfiles[r.dominant] || { name: r.dominant };
    const p = r.results.placating || 0;
    const b = r.results.blaming || 0;
    const s = r.results.superReasonable || 0;
    const i = r.results.irrelevant || 0;
    
    // Escaping comma or quote in name
    let cleanName = r.nickname.replace(/"/g, '""');
    if (cleanName.includes(',') || cleanName.includes('"') || cleanName.includes('\n')) {
      cleanName = `"${cleanName}"`;
    }
    
    csvContent += `${idx + 1},${cleanName},${formattedDate},${styleProfile.name.split(' ')[0]},${p},${b},${s},${i}\n`;
  });
  
  // Download Trigger
  try {
    // Add UTF-8 BOM to prevent Excel Chinese character garbling
    const blob = new Blob(["\ufeff" + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    
    const nowStr = new Date().toISOString().slice(0,10);
    link.setAttribute("download", `薩提爾測驗結果_${nowStr}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (err) {
    console.error("CSV Export failed:", err);
    alert("匯出 CSV 失敗，請重試。");
  }
}

// ==========================================================================
// Helper Utility Functions
// ==========================================================================
function formatDateTime(isoString) {
  try {
    const d = new Date(isoString);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const min = String(d.getMinutes()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd} ${hh}:${min}`;
  } catch (e) {
    return isoString;
  }
}

function escapeHTML(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
  const newTheme = currentTheme === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
}
