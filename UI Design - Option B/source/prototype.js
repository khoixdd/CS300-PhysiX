// UI-only alternative: no solver, grading implementation, backend or live AI.
// Source measurements are fixed demonstration snapshots, not new student evidence.
const icons = {
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
  all: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  ruler: '<path d="m3 16 13-13 5 5L8 21zM12 7l3 3m-7 1 3 3m-7 1 3 3"/>',
  mechanics:
    '<path d="M5 20h14M8 20V4h10M15 4v9"/><circle cx="15" cy="16" r="3"/>',
  waves: '<path d="M2 12c4-15 6 15 10 0s6 15 10 0"/>',
  electricity: '<path d="m13 2-9 12h7l-1 8 10-13h-7z"/>',
  heat: '<path d="M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0ZM12 6v11"/>',
  magnet:
    '<path d="M5 3v10a7 7 0 0 0 14 0V3h-5v10a2 2 0 0 1-4 0V3zM5 8h5m4 0h5"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V6a4 4 0 0 1 8 0v4M12 14v3"/>',
  timer:
    '<circle cx="12" cy="14" r="8"/><path d="M12 14V9m-3-7h6m-3 0v4m7 1 2-2"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.01"/>',
  spark:
    '<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
};
const icon = (name) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${icons[name] || icons.all}</svg>`;
const escapeHtml = (text) =>
  String(text).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const topics = [
  ["All", "Tất cả thí nghiệm", "all"],
  ["Measurement", "Phép đo", "ruler"],
  ["Mechanics", "Cơ học", "mechanics"],
  ["Waves", "Sóng", "waves"],
  ["Electricity", "Điện học", "electricity"],
  ["Thermodynamics", "Nhiệt học", "heat"],
  ["Magnetism", "Từ học", "magnet"],
];
const categoryName = (key) => topics.find((t) => t[0] === key)?.[1] || key;
function specialArtwork(uc) {
  const art =
    uc === "UC03.1"
      ? '<ellipse cx="160" cy="167" rx="64" ry="5" fill="#d7dfea"/><path d="M110 163V27h83" fill="none" stroke="#9aaec5" stroke-width="6" stroke-linecap="round"/><path d="m193 27 26 105" stroke="#6d819c" stroke-width="2"/><path d="M193 27v116" stroke="#cbd5e6" stroke-dasharray="3 3"/><circle cx="219" cy="132" r="13" fill="url(#bob)"/><rect x="80" y="160" width="62" height="6" rx="3" fill="#a6b6cb"/><path d="M193 127q14 0 24-5" fill="none" stroke="#b2bce4"/>'
      : uc === "UC03.2"
        ? '<rect x="48" y="47" width="93" height="83" rx="9" fill="#e3e9ef" stroke="#9bacc1"/><rect x="61" y="64" width="65" height="29" rx="3" fill="#f5f8fa"/><text x="93" y="83" text-anchor="middle" font-size="18" fill="#8194a2">2.00 V</text><circle cx="73" cy="111" r="4" fill="#91a6bf"/><circle cx="112" cy="111" r="4" fill="#b98a89"/><path d="M73 115v43h188V80h-33M112 115v19h68V80h10" stroke="#9eafc5" stroke-width="2" fill="none"/><circle cx="209" cy="80" r="22" fill="#f8fbff" stroke="#a1b5ce" stroke-width="2"/><text x="209" y="85" text-anchor="middle" font-size="16" fill="#849dbe">A</text><path d="M164 158h5l5-8 8 16 8-16 8 16 8-16 5 8h12" fill="none" stroke="#b2a48e" stroke-width="2"/>'
        : '<path d="M30 97c15-65 28 65 45 0s28 65 45 0 28 65 45 0 28 65 45 0 28 65 45 0" stroke="#8f9ed2" stroke-width="7" fill="none"/><path d="M27 97h258" stroke="#d0d8ea" stroke-dasharray="3 4"/>';
  return `<svg viewBox="0 0 320 190" aria-hidden="true"><defs><radialGradient id="bob"><stop stop-color="#e1ebf2"/><stop offset="1" stop-color="#758ba6"/></radialGradient></defs>${art}</svg>`;
}
let activeTopic = "All";
const normalize = (value) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/đ/g, "d");
function renderTopics() {
  document.querySelector("#topic-list").innerHTML = topics
    .map(
      ([key, label, glyph]) =>
        `<button data-topic="${key}" class="${activeTopic === key ? "active" : ""}" aria-pressed="${activeTopic === key}">${icon(glyph)}<span>${label}</span><small>${key === "All" ? CATALOG.length : CATALOG.filter((e) => e.category === key).length}</small></button>`,
    )
    .join("");
  document.querySelectorAll("[data-topic]").forEach(
    (button) =>
      (button.onclick = () => {
        activeTopic = button.dataset.topic;
        renderTopics();
        filterCards();
      }),
  );
}
document.querySelector("#cards").innerHTML = CATALOG.map(
  (e) =>
    `<article class="experiment-card" data-uc="${e.uc}"><div class="card-art ${e.category === "Thermodynamics" ? "warm" : e.category === "Magnetism" ? "purple" : ""}"><span class="card-status ${e.available ? "available" : ""}"><i class="status-dot"></i>${e.available ? "Sẵn sàng" : "Sắp ra mắt"}</span>${e.artwork || specialArtwork(e.uc)}</div><div class="card-body"><span class="card-category">${categoryName(e.category)}</span><h3>${escapeHtml(e.title)}</h3><p>${escapeHtml(e.description)}</p><div class="card-bottom">${e.available ? '<button data-go="guided">Thực hành có hướng dẫn <span>→</span></button>' : `<span class="planned">${icon("lock")}Mô phỏng sắp ra mắt</span>`}<span class="card-uc">${e.uc}</span></div></div></article>`,
).join("");
// UC IDs remain on card attributes for traceability, outside the learner's UI.
document.querySelectorAll(".card-uc").forEach((el) => el.remove());
function filterCards() {
  const query = normalize(document.querySelector(".search input").value.trim());
  const onlyAvailable = document.querySelector("#available-only").checked;
  let count = 0;
  document.querySelectorAll(".experiment-card").forEach((card, index) => {
    const e = CATALOG[index];
    const visible =
      (activeTopic === "All" || e.category === activeTopic) &&
      (!onlyAvailable || e.available) &&
      normalize(
        `${e.title} ${e.description} ${categoryName(e.category)} ${e.uc}`,
      ).includes(query);
    card.hidden = !visible;
    if (visible) count++;
  });
  document.querySelector("#visible-count").textContent = count;
  document.querySelector("#category-heading").textContent = categoryName(
    activeTopic === "All" ? "All" : activeTopic,
  );
  document.querySelector("#empty-state").hidden = count > 0;
  document.querySelector(".cards-scroll").scrollTop = 0;
}
document.querySelector(".search input").oninput = filterCards;
document.querySelector("#available-only").onchange = filterCards;
renderTopics();
filterCards();
window.showScreen = function (screen) {
  if (!["library", "guided", "results"].includes(screen)) screen = "library";
  document
    .querySelectorAll("main.screen")
    .forEach((el) => (el.hidden = el.id !== `${screen}-screen`));
  document
    .querySelectorAll("[data-nav]")
    .forEach((el) => el.classList.toggle("active", el.dataset.nav === screen));
  location.hash = screen;
};
document
  .querySelectorAll("[data-nav],[data-go]")
  .forEach(
    (button) =>
      (button.onclick = () =>
        showScreen(button.dataset.nav || button.dataset.go)),
  );
window.addEventListener("hashchange", () => showScreen(location.hash.slice(1)));
showScreen(location.hash.slice(1) || "library");
document
  .querySelectorAll("[data-icon]")
  .forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
function toast(message) {
  const el = document.querySelector("#toast");
  el.textContent = message;
  el.hidden = false;
  clearTimeout(window.toastTimeout);
  window.toastTimeout = setTimeout(() => (el.hidden = true), 4800);
}
document.querySelector("[data-assistant]").onclick = () =>
  toast(
    "Prototype: bảng trợ lý sẽ giải thích bước hiện tại và hỗ trợ khi bạn gặp khó khăn. AI trực tuyến chưa được kết nối.",
  );
document.querySelector("#export-button").onclick = () =>
  toast(
    "Xuất PDF sử dụng dữ liệu đã ghi. Bản prototype này chỉ minh họa vị trí thao tác xuất báo cáo.",
  );
document.querySelector("#ruler-tool").onclick = () => {
  document.querySelector("#ruler-note").hidden = false;
  document.querySelector("#ruler-tool").classList.add("selected");
  document.querySelector("#timer-tool").classList.remove("selected");
};
document.querySelector("#timer-tool").onclick = () => {
  document.querySelector("#ruler-note").hidden = true;
  document.querySelector("#timer-tool").classList.add("selected");
  document.querySelector("#ruler-tool").classList.remove("selected");
};
let frozen = false;
function toggleTimer() {
  if (document.querySelector("#guided-screen").hidden) return;
  frozen = !frozen;
  document.querySelector("#scene-state").textContent = frozen
    ? "Đã dừng"
    : "Đang đo";
  document.querySelector("#timer-state").textContent = frozen
    ? "Đã dừng"
    : "Đang đo";
  document.querySelector("#stop-timer").innerHTML =
    `${icon("timer")}${frozen ? "Đo lại lượt này" : "Dừng đo"} <kbd>T</kbd>`;
  document.querySelector("#timer-hint").textContent = frozen
    ? "Số liệu t = 1,20 s đang chờ xác nhận; đo lại nếu bạn dừng quá sớm."
    : "Đồng hồ và con lắc cùng dừng khi bạn nhấn T.";
}
document.querySelector("#stop-timer").onclick = toggleTimer;
document.addEventListener("keydown", (e) => {
  if (
    e.key.toLowerCase() === "t" &&
    !["INPUT", "TEXTAREA"].includes(e.target.tagName)
  )
    toggleTimer();
});

const records = [
  { l: 0.5, m: 100, a: 10, t: 14.2, T: 1.42 },
  { l: 1, m: 100, a: 10, t: 20.1, T: 2.01 },
  { l: 0.8, m: 50, a: 10, t: 17.999, T: 1.8 },
  { l: 0.8, m: 200, a: 10, t: 18, T: 1.8 },
  { l: 0.8, m: 100, a: 10, t: 18, T: 1.8 },
  { l: 0.8, m: 100, a: 5, t: 18, T: 1.8 },
];
const groups = {
  length: {
    title: "Chu kì thay đổi thế nào khi dây dài hơn?",
    label: "Chiều dài",
    number: "01",
    symbol: "l",
    rows: [0, 1],
    constant: "Giữ nguyên m = 100 g và góc thả 10°.",
    reference: "T₂ / T₁ ≈ √(l₂ / l₁)",
    ratio: "1,415",
    expected: "1,414",
    statements: [
      ["length.sqrt", "Tỉ số chu kì gần bằng căn bậc hai của tỉ số chiều dài."],
      ["length.double", "Tăng chiều dài gấp đôi thì chu kì tăng gấp đôi."],
    ],
  },
  mass: {
    title: "Quả nặng hơn có làm chu kì thay đổi?",
    label: "Khối lượng",
    number: "02",
    symbol: "m",
    rows: [2, 3],
    constant: "Giữ nguyên l = 0,80 m và góc thả 10°.",
    reference: "T₄ / T₃ ≈ 1",
    ratio: "1,000",
    expected: "1,000",
    statements: [
      ["mass.independent", "Chu kì gần như độc lập với khối lượng quả nặng."],
      ["mass.heavier", "Quả nặng có khối lượng lớn hơn thì chu kì lớn hơn."],
    ],
  },
  angle: {
    title: "Hai góc thả nhỏ có chu kì gần bằng nhau?",
    label: "Góc ban đầu",
    number: "03",
    symbol: "θ₀",
    rows: [4, 5],
    constant: "Giữ nguyên l = 0,80 m và m = 100 g.",
    reference: "T₆ / T₅ ≈ 1 trong miền góc nhỏ",
    ratio: "1,000",
    expected: "1,000",
    statements: [
      ["angle.small", "Chu kì gần bằng nhau ở hai góc thả nhỏ 5° và 10°."],
      [
        "angle.unlimited",
        "Các phép đo này chứng minh chu kì bằng nhau ở mọi góc thả.",
      ],
    ],
  },
};
const comma = (value, digits) => value.toFixed(digits).replace(".", ",");
function barChart(group) {
  const [r1, r2] = group.rows.map((index) => records[index]);
  const bars = [r1, r2]
    .map((r, i) => {
      const h = (r.T / 2.4) * 89;
      const x = 77 + i * 91;
      return `<rect x="${x}" y="${115 - h}" width="39" height="${h}" rx="4" fill="${i ? "#bdc1e6" : "#797fd9"}"/><text x="${x + 19.5}" y="${107 - h}" text-anchor="middle" fill="#7f8db0" font-size="9">${comma(r.T, 3)}</text><text x="${x + 19.5}" y="131" text-anchor="middle" fill="#a1abc0" font-size="8">Lượt ${group.rows[i] + 1}</text>`;
    })
    .join("");
  return `<svg viewBox="0 0 280 142" aria-label="So sánh chu kì hai lượt đo"><text x="3" y="10" fill="#a4aec2" font-size="8">T (s)</text><path d="M35 115h230M35 78h230M35 41h230" stroke="#edf0f6"/><text x="9" y="118" fill="#b2bacb" font-size="8">0,0</text><text x="9" y="81" fill="#b2bacb" font-size="8">1,0</text><text x="9" y="44" fill="#b2bacb" font-size="8">2,0</text>${bars}</svg>`;
}
for (const [key, g] of Object.entries(groups)) {
  const cards = g.rows
    .map((index) => {
      const r = records[index];
      return `<div class="reading-card"><span class="kicker">LƯỢT ĐO ${index + 1}</span><div class="period">${comma(r.T, 3)}<small>s</small></div><div class="trial-condition-list"><span class="${key === "length" ? "changing" : ""}">Chiều dài<b>${comma(r.l, 2)} m</b></span><span class="${key === "mass" ? "changing" : ""}">Khối lượng<b>${r.m} g</b></span><span class="${key === "angle" ? "changing" : ""}">Góc thả<b>${r.a}°</b></span><span>Thời gian t<b>${comma(r.t, 3)} s</b></span></div></div>`;
    })
    .join("");
  document.querySelector(`#view-${key}`).innerHTML =
    `<div class="investigation-heading"><div><span class="kicker">${g.number} / ẢNH HƯỞNG CỦA ${g.label.toUpperCase()}</span><h2>${g.title}</h2><p>${g.constant}</p></div><span class="variable-icon">${g.symbol}</span></div><div class="pair-layout">${cards}<div class="comparison-plot"><h3>Chu kì đo được</h3><p>Hai lượt · Một yếu tố thay đổi</p>${barChart(g)}<div class="plot-legend"><span><i class="legend-square"></i>Lượt ${g.rows[0] + 1}</span><span><i class="legend-square pale"></i>Lượt ${g.rows[1] + 1}</span></div></div></div><div class="pair-stat-strip"><span>Tỉ số đo được <b>${g.ratio}</b></span><span>Tham chiếu <b>${g.expected}</b></span><span class="strip-spacer"></span><span class="no-feedback-note">${g.reference}</span></div><div class="answer-heading"><h3>Từ bằng chứng, bạn kết luận thế nào?</h3><span>Chọn Đúng hoặc Sai cho mỗi nhận định</span></div>${g.statements.map(([name, label]) => `<div class="statement"><p>${label}</p><div class="answer-choices"><label><input type="radio" name="${name}" value="true">Đúng</label><label><input type="radio" name="${name}" value="false">Sai</label></div></div>`).join("")}<div class="model-caution">${icon("info")}Bằng chứng được so với mô hình góc nhỏ. Kết quả đánh giá chỉ hiển thị sau khi bạn nộp đủ bốn nhóm kết luận.</div>`;
}
document.querySelector("#overview-table").innerHTML =
  `<table class="data-table"><thead><tr><th>Lượt</th><th>l<br>(m)</th><th>m<br>(g)</th><th>θ₀<br>(°)</th><th>N</th><th>t đo được<br>(s)</th><th>T = t/N<br>(s)</th></tr></thead><tbody>${records.map((r, i) => `<tr><td><span>${i + 1}</span></td><td>${comma(r.l, 2)}</td><td>${r.m}</td><td>${r.a}</td><td>10</td><td>${comma(r.t, 3)}</td><td>${comma(r.T, 3)}</td></tr>`).join("")}</tbody></table>`;
document.querySelector(".overview-bottom .observation-note").innerHTML =
  `<h3>Chu kì đo được theo chiều dài</h3><svg viewBox="0 0 400 155" style="width:100%;height:155px" role="img" aria-label="Đồ thị T theo l từ sáu lượt đo"><path d="M38 15v105h330M38 77h330M38 34h330" fill="none" stroke="#e3e8f3"/><g fill="#9ca8bf" font-size="9"><text x="5" y="17">T (s)</text><text x="12" y="123">0,0</text><text x="12" y="80">1,0</text><text x="12" y="37">2,0</text><text x="112" y="138">0,50</text><text x="239" y="138">0,80</text><text x="325" y="138">1,00</text><text x="369" y="154">l (m)</text></g><g fill="#8187d5"><circle cx="120" cy="59" r="5"/><circle cx="248" cy="43" r="5"/><circle cx="333" cy="34" r="5"/></g><g fill="#8b97b6" font-size="9"><text x="111" y="48">#1</text><text x="238" y="32">#3–6</text><text x="325" y="23">#2</text></g></svg>`;
document.querySelector(
  ".overview-bottom .observation-note:last-child p",
).textContent =
  "T = t / N với N = 10. Chiều dài từ điểm treo đến tâm quả nặng; miền góc nhỏ 1°–10°, không lực cản; g = 9,8 m/s². Thời gian t do người học tự bấm đồng hồ.";
let activeTab = "length";
const tabOrder = ["overview", "length", "mass", "angle", "formula"];
function showTab(key) {
  activeTab = key;
  document.querySelectorAll("[data-tab]").forEach((el) => {
    el.classList.toggle("active", el.dataset.tab === key);
    el.setAttribute("aria-selected", el.dataset.tab === key);
  });
  document
    .querySelectorAll(".result-view")
    .forEach((el) => (el.hidden = el.id !== `view-${key}`));
  document.querySelector(".result-content").scrollTop = 0;
  document.querySelector("#result-position").textContent =
    key === "overview"
      ? "Toàn bộ sáu lượt đo"
      : `Nội dung ${tabOrder.indexOf(key)} / 4 · ${key === "formula" ? "Công thức chu kì" : "Ảnh hưởng của " + groups[key].label.toLowerCase()}`;
  const next = tabOrder[(tabOrder.indexOf(key) + 1) % 5];
  document.querySelector("#next-result").innerHTML =
    `${next === "overview" ? "Về tổng quan" : "Tiếp: " + (groups[next]?.label || "Công thức")} <span>→</span>`;
}
document
  .querySelectorAll("[data-tab]")
  .forEach((button) => (button.onclick = () => showTab(button.dataset.tab)));
document.querySelector("#next-result").onclick = () =>
  showTab(tabOrder[(tabOrder.indexOf(activeTab) + 1) % 5]);
const answerNames = {
  length: ["length.sqrt", "length.double"],
  mass: ["mass.independent", "mass.heavier"],
  angle: ["angle.small", "angle.unlimited"],
  formula: ["formula"],
};
function updateAnswers() {
  let count = 0;
  document.querySelector("#conclusion-checklist").innerHTML = Object.entries(
    answerNames,
  )
    .map(([key, names], index) => {
      const answered = names.filter((name) =>
        document.querySelector(`input[name="${name}"]:checked`),
      ).length;
      const complete = answered === names.length;
      if (complete) count++;
      return `<div class="conclusion-row ${complete ? "complete" : ""}"><span>${complete ? "✓" : index + 1}</span><div><b>${groups[key]?.label || "Công thức chu kì"}</b><small>${complete ? "Đã trả lời" : answered ? "Đang trả lời" : "Chưa trả lời"}</small></div><i>${complete ? "✓" : "○"}</i></div>`;
    })
    .join("");
  document.querySelector("#answer-count").textContent = `${count} / 4`;
  document.querySelector("#answer-bar").style.width = `${count * 25}%`;
  document.querySelector("#submit-results").disabled = count < 4;
}
document
  .querySelectorAll(".result-content input")
  .forEach((input) => (input.onchange = updateAnswers));
document.querySelector("#submit-results").onclick = () =>
  toast(
    "Prototype bố cục B: khi tích hợp, giao diện nhận kết quả từ logic đánh giá con lắc. Bản này không tự chấm hay mở khóa Open Lab.",
  );
updateAnswers();
showTab("length");
