const modePratonton = new URLSearchParams(location.search).get("pratonton") === "1";
globalThis.TETAPAN_GALERI = Object.freeze({
  endpoint: modePratonton ? "" : "https://code-quiz-4cac0u.autumnallemur16.chatgpt.site/api/penyertaan"
});
