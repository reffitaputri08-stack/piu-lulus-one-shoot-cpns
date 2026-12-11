// KOLEKSI TAUTAN: tambahkan sebanyak mungkin sumber pada setiap kategori.
// Cukup duplikasi satu objek { title, description, url } dan ubah isinya.
const resourceLinks = {
  tiu: [
    { title: "Bank Soal TIU", description: "Tambahkan tautan bank soal TIU di sini.", url: "" },
    { title: "Video Pembahasan TIU", description: "Tambahkan tautan video pembahasan di sini.", url: "" }
  ],
  twk: [
    { title: "Materi dan Latihan TWK", description: "Tambahkan tautan materi atau latihan TWK.", url: "" }
  ],
  tkp: [
    { title: "Latihan Soal TKP", description: "Tambahkan tautan latihan TKP.", url: "" }
  ],
  tryout: [
    { title: "Platform Tryout 1", description: "Ganti dengan nama dan keterangan platform.", url: "" },
    { title: "Platform Tryout 2", description: "Tambahkan platform tryout lainnya.", url: "" }
  ],
  kehutanan: [
    { title: "Materi Dasar Kehutanan", description: "Ekologi, inventarisasi, silvikultur, dan lainnya.", url: "" }
  ],
  penyuluhan: [
    { title: "Materi Penyuluhan Kehutanan", description: "Metode penyuluhan dan pemberdayaan masyarakat.", url: "" }
  ],
  regulasi: [
    { title: "Regulasi Kehutanan", description: "Tambahkan tautan JDIH atau dokumen peraturan.", url: "" }
  ],
  video: [
    { title: "Video dan Kuliah Umum", description: "Tambahkan tautan webinar atau video edukasi.", url: "" }
  ]
};

// Dialog koleksi: satu kategori dapat memuat banyak tautan.
const resourceDialog = document.getElementById("resourceDialog");
const resourceDialogTitle = document.getElementById("resourceDialogTitle");
const resourceDialogList = document.getElementById("resourceDialogList");
const resourceSearch = document.getElementById("resourceSearch");
let activeResources = [];
function renderResourceList(query = "") {
  const q = query.trim().toLowerCase();
  const filtered = activeResources.filter(item => `${item.title} ${item.description}`.toLowerCase().includes(q));
  resourceDialogList.innerHTML = "";
  if (!filtered.length) {
    resourceDialogList.innerHTML = '<p class="resource-empty">Belum ada sumber yang cocok. Tambahkan tautan melalui file <code>script.js</code>.</p>';
    return;
  }
  filtered.forEach(item => {
    const row = document.createElement("a");
    row.className = "resource-link-item";
    row.href = item.url || "#";
    if (item.url) { row.target = "_blank"; row.rel = "noopener noreferrer"; }
    else { row.classList.add("resource-link-empty"); row.addEventListener("click", e => e.preventDefault()); }
    const copy = document.createElement("span");
    const title = document.createElement("b"); title.textContent = item.title || "Sumber tanpa judul";
    const desc = document.createElement("small"); desc.textContent = item.description || "Tidak ada deskripsi.";
    copy.append(title, desc);
    const mark = document.createElement("span"); mark.className = "resource-link-mark"; mark.textContent = item.url ? "Buka ↗" : "Link belum diisi";
    row.append(copy, mark); resourceDialogList.appendChild(row);
  });
}
document.querySelectorAll("[data-link]").forEach(card => {
  card.addEventListener("click", event => {
    event.preventDefault();
    const key = card.dataset.link;
    activeResources = resourceLinks[key] || [];
    resourceDialogTitle.textContent = card.querySelector("h3")?.textContent || key.toUpperCase();
    resourceSearch.value = "";
    renderResourceList();
    resourceDialog.showModal();
  });
});
resourceSearch?.addEventListener("input", () => renderResourceList(resourceSearch.value));
document.querySelector("[data-close-resources]")?.addEventListener("click", () => resourceDialog.close());
resourceDialog?.addEventListener("click", event => { if (event.target === resourceDialog) resourceDialog.close(); });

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
