const exams = {
  vibrationDiagnosis: { name: "振動診断技術者", dataKey: "vibrationDiagnosis" },
  tribologyEngineer: { name: "トライボロジー技術者", dataKey: "tribologyEngineer" },
  nondestructiveTesting: { name: "非破壊試験技術者", dataKey: "nondestructiveTesting" },
  weldingEngineer: { name: "溶接管理技術者", dataKey: "weldingEngineer" },
  pressureEquipment: { name: "圧力設備診断技術者", dataKey: "pressureEquipment" },
  qcKentei: { name: "品質管理検定(QC検定)", dataKey: "qcKentei" },
  reliabilityEngineer: { name: "信頼性技術者", dataKey: "reliabilityEngineer" },
  machineConditionMonitor: { name: "機械状態監視診断技術者", dataKey: "machineConditionMonitor" },
  heatTreatment: { name: "金属熱処理技能士", dataKey: "heatTreatment" },
  machining: { name: "機械加工技能士", dataKey: "machining" }
};

let currentExam = "mix";
let questions = [];
let index = 0;
let score = 0;
let locked = false;

const menu = document.getElementById("menu");
const quiz = document.getElementById("quiz");
const scoreSec = document.getElementById("score");
const examButtons = document.getElementById("examButtons");
const examTitle = document.getElementById("examTitle");
const progress = document.getElementById("progress");
const barFill = document.getElementById("barFill");
const questionEl = document.getElementById("question");
const choicesEl = document.getElementById("choices");
const resultEl = document.getElementById("result");
const scoreText = document.getElementById("scoreText");

function shuffle(arr){return [...arr].sort(()=>Math.random()-0.5)}
function getAllQuestions(){return Object.values(exams).flatMap(e => (window.quizData[e.dataKey] || []).map(q => ({...q, examName:e.name})))}
function getExamQuestions(key){if(key === "mix") return getAllQuestions(); const e = exams[key]; return (window.quizData[e.dataKey] || []).map(q => ({...q, examName:e.name}));}

function renderMenu(){
  examButtons.innerHTML = "";
  const mix = document.createElement("button");
  mix.textContent = "全資格ミックス（50問）";
  mix.onclick = () => startQuiz("mix");
  examButtons.appendChild(mix);
  Object.entries(exams).forEach(([key, exam]) => {
    const btn = document.createElement("button");
    btn.textContent = exam.name;
    btn.onclick = () => startQuiz(key);
    examButtons.appendChild(btn);
  });
}

function startQuiz(key){
  currentExam = key;
  const pool = getExamQuestions(key);
  questions = shuffle(pool).slice(0, Math.min(50, pool.length));
  index = 0; score = 0; locked = false;
  menu.classList.add("hidden"); scoreSec.classList.add("hidden"); quiz.classList.remove("hidden");
  showQuestion();
}

function showQuestion(){
  locked = false;
  resultEl.textContent = "";
  const q = questions[index];
  examTitle.textContent = currentExam === "mix" ? `全資格ミックス：${q.examName}` : q.examName;
  progress.textContent = `${index + 1} / ${questions.length}`;
  barFill.style.width = `${((index) / questions.length) * 100}%`;
  questionEl.textContent = q.question;
  choicesEl.innerHTML = "";
  q.choices.forEach((choice, i) => {
    const btn = document.createElement("button");
    btn.className = "choice";
    btn.textContent = choice;
    btn.onclick = () => answer(i, btn);
    choicesEl.appendChild(btn);
  });
}

function answer(i, btn){
  if(locked) return;
  locked = true;
  const q = questions[index];
  const buttons = [...document.querySelectorAll(".choice")];
  buttons.forEach((b, n) => { if(n === q.answer) b.classList.add("correct"); });
  if(i === q.answer){ score++; resultEl.textContent = `正解：${q.explanation}`; 
  autoMoveToNextQuestion();
}
  else { btn.classList.add("wrong"); resultEl.textContent = `不正解。正解は「${q.choices[q.answer]}」。${q.explanation}`; 
  autoMoveToNextQuestion();
}
  setTimeout(() => {
    index++;
    if(index >= questions.length) finishQuiz(); else showQuestion();
  }, 1400);
}

function finishQuiz(){
  quiz.classList.add("hidden"); scoreSec.classList.remove("hidden");
  barFill.style.width = "100%";
  scoreText.textContent = `${questions.length}問中 ${score}問 正解です。正答率 ${Math.round(score / questions.length * 100)}%`;
}

document.getElementById("backBtn").onclick = () => { quiz.classList.add("hidden"); menu.classList.remove("hidden"); };
document.getElementById("retryBtn").onclick = () => startQuiz(currentExam);
document.getElementById("menuBtn").onclick = () => { scoreSec.classList.add("hidden"); menu.classList.remove("hidden"); };
document.getElementById("homeBtn").onclick = () => { location.href = "./"; };
window.addEventListener("DOMContentLoaded", renderMenu);


function autoMoveToNextQuestion() {
  setTimeout(function () {
    const nextBtn = document.getElementById("nextBtn") ||
                    document.getElementById("next-button") ||
                    document.querySelector(".next-btn") ||
                    document.querySelector(".nextButton") ||
                    document.querySelector("[data-next]");
    if (nextBtn && !nextBtn.disabled && nextBtn.offsetParent !== null) {
      nextBtn.click();
      return;
    }
    if (typeof nextQuestion === "function") {
      nextQuestion();
      return;
    }
    if (typeof showNextQuestion === "function") {
      showNextQuestion();
      return;
    }
    if (typeof loadNextQuestion === "function") {
      loadNextQuestion();
      return;
    }
  }, 1000);
}

