const forms = [
  {
    id: "lou-ol3",
    jurisdiction: "Louisville Metro",
    code: "OL-3",
    dueDate: "Apr 15, 2026",
    rows: [
      row("lou-1", "1", "Federal taxable income (1120-S line 21)", "$284,510", 0.99),
      row("lou-2", "2", "State & local taxes deducted", "$14,200", 0.96),
      row("lou-3", "3", "Net income subject to apportionment", "$298,710", 0.99),
      row("lou-4a", "4a", "Sales — KY locale", "$612,400", 0.94),
      row("lou-4b", "4b", "Sales — everywhere", "$2,910,000", 0.99),
      row("lou-5", "5", "Apportionment factor", "0.2105", 0.99),
      row("lou-6", "6", "Apportioned net profit", "$62,878", 0.99),
      row("lou-7", "7", "Local tax rate", "1.45%", 0.99),
      row("lou-8", "8", "Tax due", "$911.73", 0.99),
    ],
  },
  {
    id: "jef-jcol",
    jurisdiction: "Jefferson County",
    code: "JCOL",
    dueDate: "Apr 15, 2026",
    rows: [
      row("jef-1", "1", "Federal taxable income", "$284,510", 0.99),
      row("jef-2", "2", "Add: state taxes deducted", "$14,200", 0.96),
      row("jef-3", "3", "Net income for apportionment", "$298,710", 0.99),
      row("jef-4", "4", "Apportionment percentage", "21.05%", 0.91),
      row("jef-5", "5", "Apportioned profit subject to tax", "$62,878", 0.99),
      row("jef-6", "6", "Tax due @ 0.55%", "$345.83", 0.99),
    ],
  },
  {
    id: "lex-228",
    jurisdiction: "Lexington-Fayette",
    code: "228",
    dueDate: "Apr 15, 2026",
    rows: [
      row("lex-1", "1", "Gross receipts (KY operations)", "$1,840,200", 0.78),
      row("lex-2", "2", "Cost of goods sold", "$1,240,000", 0.92),
      row("lex-3", "3", "Operating expenses (apportioned)", "$298,400", 0.84),
      row("lex-4", "4", "Net profit (apportioned to LFUCG)", "$62,510", 0.91),
      row("lex-5", "5", "Occupational license tax @ 2.25%", "$1,406.48", 0.99),
    ],
  },
  {
    id: "bg-ol",
    jurisdiction: "Bowling Green",
    code: "BG-OL",
    dueDate: "Apr 15, 2026",
    rows: [
      row("bg-1", "1", "Receipts attributable to BG", "$184,200", 0.97),
      row("bg-2", "2", "Less: COGS allocated to BG", "$98,400", 0.92),
      row("bg-3", "3", "Net profit before tax", "$85,800", 0.99),
      row("bg-4", "4", "Tax due @ 1.85%", "$1,587.30", 0.99),
    ],
  },
  {
    id: "owb-3",
    jurisdiction: "Owensboro",
    code: "OWB-3",
    dueDate: "Apr 15, 2026",
    rows: [
      row("owb-1", "1", "Net profit (federal)", "$284,510", 0.99),
      row("owb-2", "2", "Owensboro property factor", "$184,000", 0.62),
      row("owb-3", "3", "Owensboro payroll factor", "$46,200", 0.89),
      row("owb-4", "4", "Sales factor (Owensboro)", "$92,100", 0.93),
      row("owb-5", "5", "Apportionment %", "8.4%", 0.71),
      row("owb-6", "6", "Apportioned profit", "$23,899", 0.71),
      row("owb-7", "7", "Tax due @ 1.78%", "$425.40", 0.71),
    ],
  },
  {
    id: "cov-ol",
    jurisdiction: "Covington",
    code: "COV-OL",
    dueDate: "Apr 15, 2026",
    rows: [
      row("cov-1", "1", "KY net profit", "$284,510", 0.98),
      row("cov-2", "2", "Covington apportionment", "4.20%", 0.82),
      row("cov-3", "3", "Apportioned profit", "$11,950", 0.92),
      row("cov-4", "4", "Tax due @ 2.50%", "$298.75", 0.92),
    ],
  },
];

const countyItems = [
  ["Louisville Metro", "OL-3", "approved"],
  ["Jefferson Co.", "JCOL", "approved"],
  ["Lexington-Fayette", "228", "review"],
  ["Boone County", "BC-OL", "approved"],
  ["Kenton County", "KC-NP", "review"],
  ["Bowling Green", "BG-OL", "populated"],
  ["Owensboro", "OWB-3", "flag"],
  ["Daviess County", "DC-OL", "populated"],
  ["Hopkinsville", "HKV-3", "populated"],
  ["Christian Co.", "CC-OL", "populated"],
];

const reviewRows = [
  ["Louisville Metro", "Apportioned net profit", "$284,510", "98%", "ok"],
  ["Lexington-Fayette", "Gross receipts", "$1,840,200", "78%", "review"],
  ["Owensboro", "Property factor", "$184,000", "62%", "flag"],
  ["Kenton County", "Apportionment %", "12.4%", "81%", "review"],
];

const faqs = [
  [
    "Which Kentucky jurisdictions are supported?",
    "Coverage is expanding through the v1 launch as we onboard each city and county form. The supported list at launch will be published before billing begins, and our roadmap prioritizes the jurisdictions our design partners actually file in.",
  ],
  [
    "How are forms kept current each tax year?",
    "Our form library is versioned by tax year. As jurisdictions publish new rates, line numbering, or deduction rules, our forms team updates the corresponding template and the system flags any in-flight returns that depend on the older version.",
  ],
  [
    "What data ends up where?",
    "Returns and extracted line items live in your tenant in our database, encrypted at rest. AI inference runs locally on Cattax-operated hardware — your client data is never sent to a third-party model API. Audit logs are append-only and exportable.",
  ],
  [
    "What's on the roadmap beyond auto-population?",
    "E-filing where jurisdictions support it, additional state coverage beyond Kentucky, deeper integrations with the major preparation platforms, and an expanded review queue with reviewer-level role separation.",
  ],
  [
    "How does Cattax stay aligned with preparer oversight obligations?",
    "Every populated value carries a confidence score, an upstream source pointer, and the preparer's approve/edit decision. The audit log reconstructs a field-level history of who approved what, when, against which source.",
  ],
];

const state = {
  active: 0,
  cellStates: Object.fromEntries(forms.flatMap((form) => form.rows.map((item) => [item.id, item.status]))),
  timer: null,
  userInteracted: false,
};

function row(id, line, label, value, confidence) {
  return { id, line, label, value, confidence, status: confidence >= 0.95 ? "approved" : confidence >= 0.7 ? "pending" : "flag" };
}

function cellStatus(id) {
  return state.cellStates[id] ?? "approved";
}

function formCard(form, { peek = false } = {}) {
  const wrapper = document.createElement("article");
  wrapper.className = peek ? "form-card form-card--peek" : "form-card";
  wrapper.setAttribute("aria-label", `${form.jurisdiction} ${form.code} sample form`);

  wrapper.innerHTML = `
    <div class="form-card__head">
      <div>
        <div class="form-card__label">Form ${form.code}</div>
        <div class="form-card__title">${form.jurisdiction}${peek ? "" : " — Net Profit Return"}</div>
      </div>
      <div class="form-card__meta"><div>TY 2025</div><div>${peek ? "Sample" : `Due ${form.dueDate.replace(", 2026", "")}`}</div></div>
    </div>
  `;

  const rows = peek ? form.rows.slice(0, 5) : form.rows;
  rows.forEach((item) => {
    const status = cellStatus(item.id);
    const button = document.createElement("button");
    button.type = "button";
    button.disabled = peek || status === "approved";
    button.className = `form-row form-row--${status}`;
    button.dataset.cellId = item.id;
    const badge = status === "approved" ? "" : `<span class="form-badge form-badge--${status}">${Math.round(item.confidence * 100)}%</span>`;
    button.innerHTML = `
      <span class="form-row__line">${item.line}</span>
      <span class="form-row__label"><span>${item.label}</span>${badge}</span>
      <span class="form-row__value">${item.value}</span>
    `;
    if (!peek) {
      button.addEventListener("click", () => {
        if (cellStatus(item.id) === "approved") return;
        stopCycle();
        state.cellStates[item.id] = "approved";
        renderHeroForms();
        const approvedCount = form.rows.filter((entry) => cellStatus(entry.id) === "approved").length;
        setStageHint(`${form.jurisdiction}: ${approvedCount} of ${form.rows.length} fields approved.`);
      });
    }
    wrapper.append(button);
  });

  const approved = form.rows.filter((item) => cellStatus(item.id) === "approved").length;
  const foot = document.createElement("div");
  foot.className = "form-card__foot";
  foot.textContent = `Populated by Cattax · ${approved} of ${form.rows.length} approved`;
  wrapper.append(foot);
  return wrapper;
}

function renderHeroForms() {
  const activeForm = forms[state.active];
  const prev = forms[(state.active + forms.length - 1) % forms.length];
  const next = forms[(state.active + 1) % forms.length];
  replaceChildren(document.querySelector("[data-featured-form]"), formCard(activeForm));
  replaceChildren(document.querySelector('[data-peek="prev"]'), formCard(prev, { peek: true }));
  replaceChildren(document.querySelector('[data-peek="next"]'), formCard(next, { peek: true }));
}

function replaceChildren(node, child) {
  node.replaceChildren(child);
}

function stopCycle() {
  state.userInteracted = true;
  window.clearInterval(state.timer);
  state.timer = null;
}

function setStageHint(text) {
  const hint = document.querySelector("[data-stage-hint]");
  hint.textContent = text;
}

function moveForm(direction) {
  stopCycle();
  state.active = (state.active + direction + forms.length) % forms.length;
  renderHeroForms();
  setStageHint(`Showing ${forms[state.active].jurisdiction}. Click another card to shuffle.`);
}

function startCycle() {
  state.timer = window.setInterval(() => {
    state.active = (state.active + 1) % forms.length;
    renderHeroForms();
  }, 5500);
}

function renderCountyGrid() {
  const grid = document.querySelector("[data-county-grid]");
  grid.innerHTML = countyItems
    .map(([jurisdiction, form, status]) => `<div class="county-item"><i class="${status === "approved" ? "ok" : status === "review" ? "warn" : status === "flag" ? "bad" : ""}"></i><div><strong>${jurisdiction}</strong><span>${form} · due Apr 15</span></div></div>`)
    .join("");
}

function renderReviewQueue() {
  const target = document.querySelector("[data-review-queue]");
  target.innerHTML = reviewRows
    .map(([jurisdiction, field, value, confidence, status]) => `<div class="queue-row"><strong>${jurisdiction}</strong><span>${field}</span><small>${value}</small><small><i class="${status === "ok" ? "ok" : status === "review" ? "warn" : "bad"}"></i> ${confidence}</small></div>`)
    .join("");
}

function renderKyMap() {
  const points = [
    [10, 20], [14, 22], [18, 18, "Paducah"], [26, 22, "Hopkinsville"], [32, 16, "Owensboro"], [36, 22, "Bowling Green"],
    [44, 24], [47, 13, "Louisville"], [56, 12, "Frankfort"], [64, 16, "Lexington"], [65, 8, "Covington"], [78, 19, "Richmond"],
    [80, 26, "Somerset"], [88, 22, "Hazard"], [94, 18, "Pikeville"], [22, 20], [28, 18], [40, 21], [52, 20], [60, 21],
    [70, 22], [76, 14], [84, 17], [90, 15], [96, 15], [38, 25], [50, 24], [58, 24], [68, 24], [84, 24]
  ];
  const named = new Set(["Louisville", "Lexington", "Bowling Green", "Owensboro", "Covington"]);
  const mx = (x) => 30 + (x / 100) * 640;
  const my = (y) => 30 + (y / 32) * 160;
  const circles = points.map(([x, y, name]) => {
    const highlight = named.has(name);
    const r = highlight ? 5 : name ? 3.5 : 2.2;
    const label = name ? `<text x="${mx(x)}" y="${my(y) + 15}" text-anchor="middle" font-family="Geist Mono, monospace" font-size="9" fill="${highlight ? "#1f3f2c" : "#5a5347"}">${name}</text>` : "";
    return `<g><circle cx="${mx(x)}" cy="${my(y)}" r="${r}" fill="${highlight ? "#2e5d43" : "#9c9485"}" opacity="${highlight ? 1 : 0.58}"/>${label}</g>`;
  }).join("");
  document.querySelector("[data-ky-map]").innerHTML = `
    <svg viewBox="0 0 700 220" role="img" aria-label="Kentucky local jurisdictions map">
      <path d="M 55 130 Q 80 175 160 175 L 350 165 L 550 175 Q 620 175 660 140 L 645 80 Q 560 50 430 70 L 285 80 Q 150 55 75 100 Z" fill="#e0e9e2" stroke="#a4bfae" stroke-dasharray="2 3" opacity="0.65"/>
      ${circles}
      <text x="36" y="210" font-family="Geist Mono, monospace" font-size="9.5" fill="#7a7264" letter-spacing="1">KENTUCKY · 120 COUNTIES · 400+ LOCAL JURISDICTIONS</text>
    </svg>
  `;
}

function renderFaq() {
  const list = document.querySelector("[data-faq-list]");
  list.innerHTML = faqs
    .map(([question, answer], index) => `
      <article class="faq-item">
        <button type="button" aria-expanded="${index === 0}" aria-controls="faq-panel-${index}" data-faq-button>
          <span class="faq-icon" aria-hidden="true">+</span>
          <strong>${question}</strong>
        </button>
        <div class="faq-panel" id="faq-panel-${index}" aria-hidden="${index === 0 ? "false" : "true"}"><div><p>${answer}</p></div></div>
      </article>
    `)
    .join("");

  list.addEventListener("click", (event) => {
    const button = event.target.closest("[data-faq-button]");
    if (!button) return;
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    const willOpen = button.getAttribute("aria-expanded") !== "true";
    document.querySelectorAll("[data-faq-button]").forEach((item) => item.setAttribute("aria-expanded", "false"));
    document.querySelectorAll(".faq-panel").forEach((item) => item.setAttribute("aria-hidden", "true"));
    button.setAttribute("aria-expanded", String(willOpen));
    panel.setAttribute("aria-hidden", String(!willOpen));
  });
}

function bindNav() {
  document.querySelector("[data-nav-toggle]").addEventListener("click", (event) => {
    const links = document.querySelector("[data-nav-links]");
    const open = !links.classList.contains("is-open");
    links.classList.toggle("is-open", open);
    event.currentTarget.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", () => {
      document.querySelector("[data-nav-links]").classList.remove("is-open");
      document.querySelector("[data-nav-toggle]").setAttribute("aria-expanded", "false");
    });
  });
}

function bindWaitlist() {
  const form = document.querySelector("[data-waitlist-form]");
  const email = form.elements.email;
  const message = document.querySelector("[data-waitlist-message]");
  const row = form.querySelector(".waitlist-form__row");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = email.value.trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    row.classList.toggle("has-error", !ok);
    message.classList.toggle("is-error", !ok);
    message.classList.toggle("is-success", ok);
    if (!ok) {
      message.textContent = "Please enter a valid email address.";
      email.focus();
      return;
    }
    window.localStorage.setItem("cattax.waitlist.email", value);
    message.textContent = `You're on the list: ${value}. We'll be in touch as early access opens.`;
    form.querySelector("button").textContent = "Slot requested";
  });
}

function init() {
  renderHeroForms();
  renderCountyGrid();
  renderReviewQueue();
  renderKyMap();
  renderFaq();
  bindNav();
  bindWaitlist();
  document.querySelector('[data-peek="prev"]').addEventListener("click", () => moveForm(-1));
  document.querySelector('[data-peek="next"]').addEventListener("click", () => moveForm(1));
  document.querySelector(".form-stage").addEventListener("mouseenter", () => {
    if (!state.userInteracted) window.clearInterval(state.timer);
  });
  document.querySelector(".form-stage").addEventListener("mouseleave", () => {
    if (!state.userInteracted && !state.timer) startCycle();
  });
  startCycle();
}

init();
