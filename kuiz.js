"use strict";

const questions = globalThis.SOALAN_GALERI;
const letters = ["A", "B", "C", "D"];
const icons = {
  hibiscus: '<path d="M12 12c-1-5-4-8-7-5-2 2 0 5 3 6-4 1-5 4-2 6 2 2 5 0 6-3 1 3 4 5 6 3 3-2 2-5-2-6 3-1 5-4 3-6-3-3-6 0-7 5Z"/><path d="m12 13 4-8m0 0 1-3m-1 3 3-1"/><circle cx="12" cy="13" r="1"/>',
  scale: '<path d="M12 3v18M4 21h16M3 7h18M6 7l-4 8h8L6 7Zm12 0-4 8h8l-4-8Z"/><path d="M2 15a4 4 0 0 0 8 0m4 0a4 4 0 0 0 8 0"/>',
  handshake: '<path d="m8 11 2-2a3 3 0 0 1 4 0l4.5 4.5a2 2 0 0 1-2.8 2.8l-3.2-3.2"/><path d="m14 15 1.4 1.4a1.7 1.7 0 0 1-2.4 2.4l-1.6-1.6m0 0 .7.8a1.6 1.6 0 0 1-2.3 2.2l-6.3-6.3M16 7l2-1 4 6-3 2M8 8l-2-2-4 6 2.5 2"/>',
  users: '<circle cx="12" cy="8" r="3"/><path d="M6 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2H6Zm10-15a3 3 0 0 1 0 6m3 3a4 4 0 0 1 3 4v2m-14-15a3 3 0 0 0 0 6m-3 3a4 4 0 0 0-3 4v2"/>',
  discussion: '<path d="M3 5h14v10H9l-4 3v-3H3z"/><path d="M17 9h4v10h-2v3l-4-3h-4v-4M6 10h8"/>',
  vote: '<path d="M3 13h18v8H3zM7 13l-1-1 4-8 7 3-3 6M8 17h8"/><path d="m10 8 1 2 3-2"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
};

function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true">${icons[name]}</svg>`;
}

const get = (id) => document.getElementById(id);
const welcome = get("welcome");
const quiz = get("quiz");
const results = get("results");
const form = get("quiz-form");
const options = get("options");
const reflection = get("reflection");
const reflectionField = get("reflection-field");
const validation = get("validation");
const prompt = get("prompt");
const next = get("next");
const retry = get("retry");
let questionIndex = 0;
let answers = Array(questions.length).fill(null);
let justification = "";
let activeAttempt = null;

for (const element of document.querySelectorAll("[data-icon]")) {
  element.innerHTML = icon(element.dataset.icon);
}

function showScreen(screen) {
  welcome.hidden = screen !== welcome;
  quiz.hidden = screen !== quiz;
  results.hidden = screen !== results;
}

function clearValidation() {
  validation.hidden = true;
  reflection.removeAttribute("aria-invalid");
}

function updateReflection() {
  const visible = questionIndex === questions.length - 1 && answers[questionIndex] !== null;
  reflectionField.hidden = !visible;
  reflection.required = visible;
}

function renderQuestion(focus = true) {
  const question = questions[questionIndex];
  const iconElement = get("question-icon");

  get("step-text").textContent = `Soalan ${questionIndex + 1} daripada ${questions.length}`;
  get("progress").value = questionIndex + 1;
  form.className = `paper question ${question.theme}`;
  iconElement.innerHTML = icon(question.icon);
  get("topic").textContent = question.topic;
  prompt.textContent = question.prompt;
  options.replaceChildren();

  question.options.forEach((text, index) => {
    const label = document.createElement("label");
    label.className = "option";
    const letter = document.createElement("span");
    letter.className = "option-letter";
    letter.setAttribute("aria-hidden", "true");
    letter.textContent = letters[index];
    const wording = document.createElement("span");
    wording.textContent = text;
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = letters[index];
    radio.checked = answers[questionIndex] === radio.value;
    radio.required = true;
    label.append(letter, wording, radio);
    options.append(label);
  });

  reflection.value = justification;
  updateReflection();
  clearValidation();
  next.textContent = questionIndex === questions.length - 1 ? "HANTAR JAWAPAN" : "Seterusnya";
  if (focus) prompt.focus();
}

function describeChoice(question, letter) {
  return `${letter}. ${question.options[letters.indexOf(letter)]}`;
}

function reviewAnswer(question, index) {
  const correct = answers[index] === question.answer;
  const item = document.createElement("details");
  item.className = `review-item ${correct ? "correct" : "incorrect"}`;
  item.open = true;
  const summary = document.createElement("summary");
  summary.textContent = `Soalan ${index + 1} · ${question.topic}`;
  const verdict = document.createElement("span");
  verdict.className = "verdict";
  verdict.textContent = correct ? "✓ Betul" : "× Salah";
  summary.append(verdict);
  item.append(summary);
  const entries = [
    ["Soalan", question.prompt],
    ["Jawapan anda", describeChoice(question, answers[index])],
    ["Jawapan betul", describeChoice(question, question.answer)],
    ["Penjelasan", question.feedback]
  ];
  for (const [label, value] of entries) {
    const entry = document.createElement("p");
    const title = document.createElement("strong");
    title.textContent = label;
    entry.append(title, " · ", value);
    item.append(entry);
  }
  return item;
}

function renderResults() {
  const graded = questions.filter((question) => question.answer);
  const score = graded.filter((question, index) => question.answer === answers[index]).length;
  const percentage = Math.round((score / graded.length) * 100);
  get("score-ring").style.setProperty("--score", `${percentage}%`);
  get("percent").textContent = `${percentage}%`;
  get("score").textContent = `Skor Kefahaman: ${score}/${graded.length} · ${percentage}%`;
  get("score-summary").textContent = `${score} betul • ${graded.length - score} salah`;
  get("review").replaceChildren(...graded.map(reviewAnswer));
  const decision = questions.at(-1);
  const choice = answers.at(-1);
  get("chosen").textContent = describeChoice(decision, choice);
  get("reason").textContent = justification;
  get("reflection-feedback").textContent = decision.feedback[letters.indexOf(choice)];
  get("participation").hidden = true;
  showScreen(results);
  get("result-title").focus();
}

function setParticipation(message, canRetry = false) {
  get("participation").hidden = false;
  get("participation-text").textContent = message;
  retry.hidden = !canRetry;
}

async function sendParticipation(attempt) {
  const endpoint = globalThis.TETAPAN_GALERI?.endpoint;
  if (!endpoint) {
    setParticipation("Undian bersama tidak tersedia pada salinan ini. Keputusan kuiz anda masih boleh disemak.");
    return;
  }

  setParticipation("Sedang menghantar penyertaan untuk undian bersama…");
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(attempt),
      signal: controller.signal,
      credentials: "omit"
    });
    if (!response.ok) throw new Error("Undian belum direkodkan.");
    if (activeAttempt === attempt) setParticipation("Penyertaan tanpa nama anda telah direkodkan.");
  } catch {
    if (activeAttempt === attempt) {
      setParticipation("Undian belum dapat disahkan. Keputusan kuiz anda tersedia dan penghantaran boleh dicuba semula.", true);
    }
  } finally {
    clearTimeout(timeout);
  }
}

function showValidation(message, target) {
  validation.hidden = false;
  validation.textContent = message;
  if (target === reflection) reflection.setAttribute("aria-invalid", "true");
  target.focus();
}

options.addEventListener("change", (event) => {
  answers[questionIndex] = event.target.value;
  updateReflection();
  clearValidation();
});

reflection.addEventListener("input", () => {
  justification = reflection.value;
  if (reflection.value.trim()) clearValidation();
});

get("start").addEventListener("click", () => {
  showScreen(quiz);
  renderQuestion();
});

get("back").addEventListener("click", () => {
  if (questionIndex === 0) {
    showScreen(welcome);
    get("start").focus();
    return;
  }
  questionIndex -= 1;
  renderQuestion();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (answers[questionIndex] === null) {
    showValidation("Sila pilih satu jawapan untuk meneruskan.", options.querySelector("input"));
    return;
  }

  if (questionIndex < questions.length - 1) {
    questionIndex += 1;
    renderQuestion();
    return;
  }

  justification = reflection.value.trim();
  if (!justification) {
    showValidation("Sila nyatakan alasan anda secara ringkas.", reflection);
    return;
  }

  renderResults();
  if (typeof globalThis.crypto?.randomUUID !== "function") {
    setParticipation("Undian bersama memerlukan pelayar moden dan sambungan selamat.");
    return;
  }

  activeAttempt = { id: crypto.randomUUID(), answers: [...answers], reason: justification };
  void sendParticipation(activeAttempt);
});

retry.addEventListener("click", () => {
  if (activeAttempt) void sendParticipation(activeAttempt);
});

get("restart").addEventListener("click", () => {
  activeAttempt = null;
  questionIndex = 0;
  answers = Array(questions.length).fill(null);
  justification = "";
  form.reset();
  renderQuestion(false);
  showScreen(welcome);
  get("start").focus();
});
