"use strict";

const languageText = {
  ms: {
    brand: "Ruang Suara", qr: "Kod QR", kicker: "Kuiz Keadilan Sosial",
    title: "Suara Anda, Pilihan Anda!", subtitle: "Antara suara majoriti dan keadilan minoriti.",
    featureTitle: "Tidak Sehaluan, Tetap Bersatu.",
    featureBody: "Apabila masa dan bajet terhad, bagaimana anda memastikan semua suara didengari?",
    featureMeta: "8 soalan · 3–5 minit", scenarioLabel: "Baca situasi",
    scenarioBody: "Sebuah kelab mahasiswa pelbagai kaum merancang program kebudayaan untuk memupuk perpaduan. Oleh sebab masa dan bajet terhad, majoriti memilih persembahan budaya yang lebih dikenali. Namun, minoriti meminta agar budaya kaum lain turut diberikan ruang. Sebagai presiden kelab, anda perlu membuat keputusan yang adil tanpa mengabaikan kekangan masa dan bajet.",
    reflectionLabel: "Alasan anda (pilihan)", reflectionPlaceholder: "Tulis satu ayat…",
    previous: "Kembali", next: "Seterusnya", check: "Semak jawapan", results: "Lihat keputusan",
    reflection: "Refleksi", quiz: "Uji pengetahuan", step: (step, total) => `Soalan ${step} / ${total}`,
    correct: "Betul!", incorrect: "Jawapan belum tepat.",
    resultKicker: "Ringkasan kuiz", resultTitle: "Kuiz selesai!",
    resultSummary: (score, total) => `${score} daripada ${total} soalan pengetahuan dijawab dengan betul.`,
    resultNote: "Bahagian refleksi terbuka kepada pelbagai pandangan. Markah hanya dikira untuk bahagian pengetahuan.",
    restart: "Cuba lagi", reviewTitle: "Semak jawapan", yourAnswer: "Jawapan anda", rightAnswer: "Jawapan betul", skipped: "Tiada jawapan",
    reading: "Bacaan asal", originalForm: "Borang asal", source: "Muat turun kod sumber",
    qrTitle: "Imbas untuk buka kuiz", downloadQr: "Muat turun PNG", downloadZip: "Muat turun ZIP", copyLink: "Salin pautan", copied: "Pautan disalin."
  },
  zh: {
    brand: "发声空间", qr: "二维码", kicker: "社会公正测验",
    title: "你的声音，你的选择！", subtitle: "在多数意见与少数群体的公平之间。",
    featureTitle: "意见可以不同，依然可以团结。",
    featureBody: "当时间和预算有限，你会怎样确保每个群体的声音都被听见？",
    featureMeta: "8 题 · 约 3–5 分钟", scenarioLabel: "阅读情境",
    scenarioBody: "一个由不同族群学生组成的大学社团，计划举办文化活动来促进团结。由于时间和预算有限，多数成员选择了比较熟悉的文化表演。少数成员希望其他族群的文化也有展示机会。作为社团主席，你需要在考虑时间和预算限制的同时，做出公平的决定。",
    reflectionLabel: "你的理由（选填）", reflectionPlaceholder: "用一句话回答……",
    previous: "上一题", next: "下一题", check: "检查答案", results: "查看结果",
    reflection: "情境反思", quiz: "知识测验", step: (step, total) => `第 ${step} / ${total} 题`,
    correct: "答对了！", incorrect: "这道题答错了。",
    resultKicker: "测验总结", resultTitle: "测验完成！",
    resultSummary: (score, total) => `你答对了 ${total} 道知识题中的 ${score} 道。`,
    resultNote: "反思题可以有不同观点。分数只计算知识题。",
    restart: "再做一次", reviewTitle: "回顾答案", yourAnswer: "你的答案", rightAnswer: "正确答案", skipped: "未作答",
    reading: "原始阅读材料", originalForm: "原始问卷", source: "下载网站源码",
    qrTitle: "扫码打开测验", downloadQr: "下载 PNG", downloadZip: "下载 ZIP", copyLink: "复制链接", copied: "链接已复制。"
  }
};

const byId = (id) => document.getElementById(id);
const questionView = byId("question-view");
const resultView = byId("result-view");
const form = byId("answer-form");
const heading = byId("question-title");
const description = byId("question-description");
const progress = byId("progress");
const options = byId("options");
const scenario = byId("scenario");
const reflectionField = byId("reflection-field");
const reflection = byId("reflection");
const feedback = byId("feedback");
const advance = byId("advance");
const back = byId("back");
const qrDialog = byId("qr-dialog");
const copyStatus = byId("copy-status");
const languageButtons = document.querySelectorAll("[data-language]");
const letters = ["A", "B", "C"];

let language = "ms";
let current = 0;
let selections = new Array(questions.length).fill(null);
let checked = new Set();
let finished = false;

function renderLanguage() {
  const text = languageText[language];
  document.documentElement.lang = language === "ms" ? "ms" : "zh-Hans";
  document.title = `${text.title} | ${text.kicker}`;
  document.querySelectorAll("[data-text]").forEach((element) => {
    element.textContent = text[element.dataset.text];
  });
  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
}

function renderOptions(choice, question, content, locked) {
  options.replaceChildren();
  content.options.forEach((label, index) => {
    const option = document.createElement("label");
    option.className = "option";

    const letter = document.createElement("span");
    letter.className = "option-letter";
    letter.setAttribute("aria-hidden", "true");
    letter.textContent = letters[index];

    const wording = document.createElement("span");
    wording.textContent = label;

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = index;
    radio.checked = choice === index;
    radio.disabled = locked;
    radio.required = !locked;

    if (locked && index === question.answer) {
      option.classList.add("correct");
    } else if (locked && index === choice) {
      option.classList.add("incorrect");
    }

    option.append(letter, wording, radio);
    options.append(option);
  });
}

function renderQuestion() {
  const text = languageText[language];
  const question = questions[current];
  const content = question[language];
  const writing = question.kind === "writing";
  const quiz = question.kind === "quiz";
  const locked = checked.has(current);
  const choice = selections[current];

  byId("section-title").textContent = quiz ? text.quiz : text.reflection;
  byId("step-text").textContent = text.step(current + 1, questions.length);
  progress.max = questions.length;
  progress.value = current + 1;
  heading.textContent = content.title;
  description.textContent = content.prompt || "";
  description.hidden = !content.prompt;

  scenario.hidden = quiz;
  reflectionField.hidden = !writing;
  options.hidden = writing;
  if (writing) {
    options.replaceChildren();
    reflection.value = choice || "";
    reflection.placeholder = text.reflectionPlaceholder;
  } else {
    renderOptions(choice, question, content, locked);
  }

  feedback.hidden = !locked;
  feedback.replaceChildren();
  if (locked) {
    const right = choice === question.answer;
    const status = document.createElement("strong");
    status.textContent = right ? text.correct : text.incorrect;
    feedback.dataset.correct = String(right);
    feedback.append(status, content.explanation);
  }

  back.hidden = current === 0;
  advance.disabled = !writing && choice === null;
  if (quiz && !locked) {
    advance.textContent = text.check;
  } else {
    advance.textContent = current === questions.length - 1 ? text.results : text.next;
  }
}

function moveTo(index) {
  current = index;
  scenario.open = index === 0;
  renderQuestion();
  heading.focus();
}

function renderResults() {
  const text = languageText[language];
  const knowledgeQuestions = questions.filter((question) => question.kind === "quiz");
  const correct = questions.reduce((count, question, index) => {
    return count + Number(question.kind === "quiz" && question.answer === selections[index]);
  }, 0);

  byId("score").textContent = `${correct}/${knowledgeQuestions.length}`;
  byId("result-summary").textContent = text.resultSummary(correct, knowledgeQuestions.length);
  const items = byId("review-items");
  items.replaceChildren();

  questions.forEach((question, index) => {
    const content = question[language];
    const choice = selections[index];
    const selectedText = question.kind === "writing" ? choice : content.options[choice];
    const item = document.createElement("details");
    const title = document.createElement("summary");
    title.textContent = `${index + 1}. ${content.title}`;

    const userAnswer = document.createElement("p");
    userAnswer.textContent = selectedText ? `${text.yourAnswer} · ${selectedText}` : text.skipped;
    item.append(title, userAnswer);
    if (question.kind === "quiz") {
      userAnswer.className = choice === question.answer ? "right" : "wrong";
      const answer = document.createElement("p");
      answer.textContent = `${text.rightAnswer} · ${content.options[question.answer]}`;
      const explanation = document.createElement("p");
      explanation.textContent = content.explanation;
      item.append(answer, explanation);
    }
    items.append(item);
  });
}

options.addEventListener("change", (event) => {
  selections[current] = Number(event.target.value);
  advance.disabled = false;
});

reflection.addEventListener("input", () => {
  selections[current] = reflection.value;
});

back.addEventListener("click", () => {
  moveTo(current - 1);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = questions[current];
  if (question.kind !== "writing" && selections[current] === null) return;

  if (question.kind === "quiz" && !checked.has(current)) {
    checked.add(current);
    renderQuestion();
    advance.focus();
    return;
  }

  if (current < questions.length - 1) {
    moveTo(current + 1);
    return;
  }

  finished = true;
  questionView.hidden = true;
  resultView.hidden = false;
  renderResults();
  byId("result-title").focus();
});

byId("restart").addEventListener("click", () => {
  selections = new Array(questions.length).fill(null);
  checked = new Set();
  finished = false;
  questionView.hidden = false;
  resultView.hidden = true;
  moveTo(0);
});

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    language = button.dataset.language;
    renderLanguage();
    if (finished) renderResults();
    else renderQuestion();
  });
});

byId("open-qr").addEventListener("click", () => {
  copyStatus.textContent = "";
  qrDialog.showModal();
});

byId("copy-link").addEventListener("click", async () => {
  const url = new URL("./", window.location.href).href;
  try {
    await navigator.clipboard.writeText(url);
    copyStatus.textContent = languageText[language].copied;
  } catch {
    copyStatus.textContent = url;
  }
});

scenario.open = true;
renderLanguage();
renderQuestion();
