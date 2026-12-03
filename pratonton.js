"use strict";
const view = new URLSearchParams(location.search).get("paparan");
const linkValue = view === "telefon" ? "telefon" : "desktop";
document.getElementById("preview-frame").classList.toggle("phone", view === "telefon");
document.querySelector(`a[href="?paparan=${linkValue}"]`).setAttribute("aria-current", "page");
