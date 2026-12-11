// Ubah URL di bawah ini dengan tautan sumber belajar yang kamu kumpulkan.
const resourceLinks = {
  tiu: "", twk: "", tkp: "", tryout: "https://academy.asnpath.id/",
  kehutanan: "", penyuluhan: "", regulasi: "", video: ""
};

// Navigasi mobile
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle?.addEventListener("click", () => mainNav.classList.toggle("open"));
mainNav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => mainNav.classList.remove("open")));

// Kartu sumber belajar: jika URL belum diisi, tampilkan pengingat.
document.querySelectorAll("[data-link]").forEach(card => {
  const key = card.dataset.link;
  const url = resourceLinks[key];
  if (url) {
    card.href = url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";
    card.classList.remove("is-empty");
  } else {
    card.classList.add("is-empty");
    card.addEventListener("click", event => {
      event.preventDefault();
      alert("Tautan kategori " + key.toUpperCase() + " belum ditambahkan. Edit resourceLinks di script.js.");
    });
  }
});

// Progress roadmap — disimpan di browser pengguna.
const checks = [...document.querySelectorAll("#roadmap input[type='checkbox']")];
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const storageKey = "rimbabiru-roadmap-v1";
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
  checks.forEach((input, i) => input.checked = Boolean(saved[i]));
} catch (_) {}
function updateProgress() {
  const done = checks.filter(input => input.checked).length;
  const percent = Math.round(done / checks.length * 100);
  progressBar.style.width = percent + "%";
  progressText.textContent = percent + "% selesai";
  try { localStorage.setItem(storageKey, JSON.stringify(checks.map(input => input.checked))); } catch (_) {}
}
checks.forEach(input => input.addEventListener("change", updateProgress));
updateProgress();
