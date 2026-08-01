const countries = [
  { name: "대한민국", flag: "🇰🇷", level: "easy" },
  { name: "일본", flag: "🇯🇵", level: "easy" },
  { name: "미국", flag: "🇺🇸", level: "easy" },
  { name: "중국", flag: "🇨🇳", level: "easy" },
  { name: "프랑스", flag: "🇫🇷", level: "easy" },
  { name: "영국", flag: "🇬🇧", level: "easy" },
  { name: "독일", flag: "🇩🇪", level: "easy" },
  { name: "캐나다", flag: "🇨🇦", level: "easy" },
  { name: "이탈리아", flag: "🇮🇹", level: "easy" },
  { name: "스페인", flag: "🇪🇸", level: "easy" },
  { name: "브라질", flag: "🇧🇷", level: "normal" },
  { name: "인도", flag: "🇮🇳", level: "normal" },
  { name: "멕시코", flag: "🇲🇽", level: "normal" },
  { name: "튀르키예", flag: "🇹🇷", level: "normal" },
  { name: "남아프리카공화국", flag: "🇿🇦", level: "normal" },
  { name: "호주", flag: "🇦🇺", level: "normal" },
  { name: "스웨덴", flag: "🇸🇪", level: "normal" },
  { name: "그리스", flag: "🇬🇷", level: "normal" },
  { name: "아르헨티나", flag: "🇦🇷", level: "normal" },
  { name: "포르투갈", flag: "🇵🇹", level: "normal" },
  { name: "네팔", flag: "🇳🇵", level: "hard" },
  { name: "부탄", flag: "🇧🇹", level: "hard" },
  { name: "세이셸", flag: "🇸🇨", level: "hard" },
  { name: "키리바시", flag: "🇰🇮", level: "hard" },
  { name: "몰도바", flag: "🇲🇩", level: "hard" },
  { name: "안도라", flag: "🇦🇩", level: "hard" },
  { name: "벨리즈", flag: "🇧🇿", level: "hard" },
  { name: "브루나이", flag: "🇧🇳", level: "hard" },
  { name: "에스와티니", flag: "🇸🇿", level: "hard" },
  { name: "바누아투", flag: "🇻🇺", level: "hard" },
  { name: "나우루", flag: "🇳🇷", level: "extreme", group: "pacific" },
  { name: "투발루", flag: "🇹🇻", level: "extreme", group: "pacific" },
  { name: "미크로네시아", flag: "🇫🇲", level: "extreme", group: "pacific" },
  { name: "마셜 제도", flag: "🇲🇭", level: "extreme", group: "pacific" },
  { name: "팔라우", flag: "🇵🇼", level: "extreme", group: "pacific" },
  { name: "솔로몬 제도", flag: "🇸🇧", level: "extreme", group: "pacific" },
  { name: "코모로", flag: "🇰🇲", level: "extreme", group: "islands" },
  { name: "상투메 프린시페", flag: "🇸🇹", level: "extreme", group: "islands" },
  { name: "카보베르데", flag: "🇨🇻", level: "extreme", group: "islands" },
  { name: "기니비사우", flag: "🇬🇼", level: "extreme", group: "africa" },
  { name: "적도 기니", flag: "🇬🇶", level: "extreme", group: "africa" },
  { name: "지부티", flag: "🇩🇯", level: "extreme", group: "africa" },
  { name: "에리트레아", flag: "🇪🇷", level: "extreme", group: "africa" },
  { name: "도미니카", flag: "🇩🇲", level: "extreme", group: "caribbean" },
  { name: "그레나다", flag: "🇬🇩", level: "extreme", group: "caribbean" },
  { name: "세인트키츠 네비스", flag: "🇰🇳", level: "extreme", group: "caribbean" },
  { name: "세인트루시아", flag: "🇱🇨", level: "extreme", group: "caribbean" },
  { name: "세인트빈센트 그레나딘", flag: "🇻🇨", level: "extreme", group: "caribbean" },
  { name: "앤티가 바부다", flag: "🇦🇬", level: "extreme", group: "caribbean" },
  { name: "동티모르", flag: "🇹🇱", level: "extreme", group: "islands" },
];

const hostLines = {
  start: [
    "다음 목적지의 국기를 확인하세요. 여권은 제가 들고 있습니다.",
    "탑승권은 준비됐고, 문제는 국기입니다.",
    "국기 하나 보고 나라 맞히기. 공항 직원들도 은근히 기대 중입니다.",
  ],
  correct: [
    "입국 승인! 캐리어도 무사히 도착했습니다.",
    "도장 쾅. 이 정도면 자동 출입국 심사대가 경례합니다.",
    "정답입니다. 공항 전광판에 이름 올려도 되겠습니다.",
    "국기가 방금 엄지를 들었습니다. 보이지는 않지만요.",
  ],
  wrong: [
    "수하물은 도착했는데, 나라는 틀렸습니다.",
    "이 비행기는 다른 나라에 착륙했습니다. 기장도 당황 중입니다.",
    "외교 문제까지는 아닙니다. 아직은요.",
    "국기가 살짝 서운해했습니다. 금방 풀릴 겁니다.",
  ],
  combo: [
    "3연속 정답! 여권이 은근히 뜨거워지고 있습니다.",
    "5연속 정답! 지도책이 조용히 책장을 덮었습니다.",
    "7연속 정답! 입국 심사관이 당신에게 질문을 받기 시작했습니다.",
  ],
};

const rankTitles = [
  { min: 100, title: "UN 비공식 국기 에이스", copy: "오늘은 국기들이 먼저 줄을 섰습니다." },
  { min: 80, title: "국기 감별사", copy: "여권에 도장 찍는 소리가 경쾌했습니다." },
  { min: 60, title: "세계여행 준비생", copy: "몇 번 갈아타긴 했지만 목적지는 대체로 맞았습니다." },
  { min: 30, title: "기내식 분석가", copy: "나라는 놓쳤지만 비행 분위기는 즐겼습니다." },
  { min: 0, title: "출국장 방황자", copy: "괜찮습니다. 모든 여행은 게이트를 찾는 것부터 시작합니다." },
];

const introScreen = document.querySelector("#introScreen");
const gameScreen = document.querySelector("#gameScreen");
const resultScreen = document.querySelector("#resultScreen");
const modeSelect = document.querySelector("#modeSelect");
const startButton = document.querySelector("#startButton");
const restartButton = document.querySelector("#restartButton");
const reviewButton = document.querySelector("#reviewButton");
const stamp = document.querySelector("#stamp");
const scoreEl = document.querySelector("#score");
const progressEl = document.querySelector("#progress");
const comboEl = document.querySelector("#combo");
const hostLine = document.querySelector("#hostLine");
const flagEmoji = document.querySelector("#flagEmoji");
const answers = document.querySelector("#answers");
const feedback = document.querySelector("#feedback");
const finalScore = document.querySelector("#finalScore");
const accuracy = document.querySelector("#accuracy");
const rankTitle = document.querySelector("#rankTitle");
const resultCopy = document.querySelector("#resultCopy");
const missedBox = document.querySelector("#missedBox");

let questions = [];
let current = 0;
let score = 0;
let combo = 0;
let missed = [];
let locked = false;
let reviewPool = [];

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function sample(items, count) {
  return shuffle(items).slice(0, count);
}

function randomLine(lines) {
  return lines[Math.floor(Math.random() * lines.length)];
}

function comboLineFor(count) {
  const linesByCombo = {
    3: hostLines.combo[0],
    5: hostLines.combo[1],
    7: hostLines.combo[2],
  };

  return linesByCombo[count] || null;
}

function poolForMode(mode) {
  if (mode === "easy") {
    return countries.filter((country) => country.level === "easy");
  }

  if (mode === "hard") {
    return countries.filter((country) => country.level !== "easy" && country.level !== "extreme");
  }

  if (mode === "extreme") {
    return countries.filter((country) => country.level === "extreme");
  }

  return countries.filter((country) => country.level !== "extreme");
}

function distractorsFor(answer, mode) {
  if (mode !== "extreme" && answer.level !== "extreme") {
    return sample(
      countries.filter((country) => country.name !== answer.name),
      3,
    );
  }

  const extremePool = countries.filter((country) => country.level === "extreme");
  const sameGroup = extremePool.filter(
    (country) => country.name !== answer.name && country.group === answer.group,
  );
  const backup = extremePool.filter(
    (country) => country.name !== answer.name && country.group !== answer.group,
  );
  const preferred = sample(sameGroup, 3);

  if (preferred.length === 3) {
    return preferred;
  }

  return [...preferred, ...sample(backup, 3 - preferred.length)];
}

function buildQuestions(mode, forcedPool) {
  const pool = forcedPool?.length ? forcedPool : poolForMode(mode);
  return sample(pool, Math.min(10, pool.length)).map((answer) => {
    const distractors = distractorsFor(answer, mode);

    return {
      answer,
      options: shuffle([answer, ...distractors]),
    };
  });
}

function showScreen(screen) {
  introScreen.classList.toggle("hidden", screen !== "intro");
  gameScreen.classList.toggle("hidden", screen !== "game");
  resultScreen.classList.toggle("hidden", screen !== "result");
}

function startGame(forcedPool) {
  questions = buildQuestions(modeSelect.value, forcedPool);
  current = 0;
  score = 0;
  combo = 0;
  missed = [];
  locked = false;
  stamp.textContent = "탑승";
  showScreen("game");
  renderQuestion();
}

function renderQuestion() {
  const question = questions[current];
  locked = false;
  scoreEl.textContent = score;
  progressEl.textContent = `${current + 1}/${questions.length}`;
  comboEl.textContent = combo;
  flagEmoji.textContent = question.answer.flag;
  flagEmoji.setAttribute("aria-label", `${question.answer.name} 국기`);
  hostLine.textContent = randomLine(hostLines.start);
  feedback.textContent = "정답을 골라주세요.";
  feedback.className = "feedback";
  answers.innerHTML = "";

  question.options.forEach((option) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.type = "button";
    button.textContent = option.name;
    button.addEventListener("click", () => chooseAnswer(option, button));
    answers.append(button);
  });
}

function chooseAnswer(option, button) {
  if (locked) return;
  locked = true;

  const question = questions[current];
  const isCorrect = option.name === question.answer.name;
  const answerButtons = [...answers.querySelectorAll(".answer")];

  answerButtons.forEach((answerButton) => {
    answerButton.disabled = true;
    if (answerButton.textContent === question.answer.name) {
      answerButton.classList.add("correct");
    }
  });

  if (isCorrect) {
    combo += 1;
    score += 10 + Math.min(combo * 2, 20);
    stamp.textContent = "승인";
    hostLine.textContent = comboLineFor(combo) || randomLine(hostLines.correct);
    feedback.textContent = `정답! ${question.answer.name}행 비행기에 탑승했습니다.`;
    feedback.classList.add("good");
  } else {
    combo = 0;
    missed.push(question.answer);
    stamp.textContent = "재심사";
    button.classList.add("wrong");
    hostLine.textContent = randomLine(hostLines.wrong);
    feedback.textContent = `오답입니다. 정답은 ${question.answer.name}입니다.`;
    feedback.classList.add("bad");
  }

  scoreEl.textContent = score;
  comboEl.textContent = combo;

  window.setTimeout(() => {
    current += 1;
    if (current >= questions.length) {
      finishGame();
      return;
    }

    renderQuestion();
  }, 1250);
}

function finishGame() {
  const correctCount = questions.length - missed.length;
  const percent = Math.round((correctCount / questions.length) * 100);
  const rank = rankTitles.find((item) => percent >= item.min);
  reviewPool = [...new Map(missed.map((country) => [country.name, country])).values()];

  stamp.textContent = "도착";
  finalScore.textContent = score;
  accuracy.textContent = `${percent}%`;
  rankTitle.textContent = rank.title;
  resultCopy.textContent = rank.copy;

  if (reviewPool.length) {
    missedBox.innerHTML = `<strong>재심사 대상:</strong> ${reviewPool
      .map((country) => `${country.flag} ${country.name}`)
      .join(", ")}`;
    reviewButton.classList.remove("hidden");
  } else {
    missedBox.innerHTML = "<strong>재심사 대상 없음.</strong> 오늘 국기들이 편안히 잠들겠습니다.";
    reviewButton.classList.add("hidden");
  }

  showScreen("result");
}

startButton.addEventListener("click", () => startGame());
restartButton.addEventListener("click", () => startGame());
reviewButton.addEventListener("click", () => startGame(reviewPool));
