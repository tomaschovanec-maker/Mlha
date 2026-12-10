
"use strict";

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const fmt = (n) => n.toLocaleString("cs-CZ") + " Kč";

// Velikosti parfémů
const SIZES = [10, 30, 50, 100];

// Data parfémů, jejich fotografie, barvy a ceny
const scents = [
  {
    id: "led",
    name: "Mrazivý dech",
    c1: "#a9ddf2",
    c2: "#4a8fc4",
    image: "https://images.unsplash.com/photo-1680607621633-164ca52ed65b?auto=format&fit=crop&w=1400&q=85",
    desc: "Čistá a studená vůně pro ranní město. Citrusy a máta se nad minerálním základem pomalu otevírají.",
    top: "Grapefruit, máta, bergamot",
    heart: "Zelený čaj, jalovec",
    base: "Bílé pižmo, cedr",
    prices: [390, 890, 1290, 1890],
  },
  {
    id: "jantar",
    name: "Zlatý soumrak",
    c1: "#f6c46b",
    c2: "#c4701f",
    image: "https://images.unsplash.com/photo-1635796332668-78830169097d?auto=format&fit=crop&w=1400&q=85",
    desc: "Hřejivá a hladká vůně na zimní večery. Vanilka a jantar drží na kůži celý den.",
    top: "Kardamom, pomeranč",
    heart: "Jantar, tonka",
    base: "Vanilka, benzoin, santal",
    prices: [450, 990, 1490, 2190],
  },
  {
    id: "ruze",
    name: "Růžový sen",
    c1: "#f7bdd0",
    c2: "#c4507a",
    image: "https://images.unsplash.com/photo-1680503504076-e5c61901c36d?auto=format&fit=crop&w=1400&q=85",
    desc: "Moderní růže bez pudrovosti. Šťavnatý okvětní lístek, pepř a hluboké dřevo.",
    top: "Růžový pepř, malina",
    heart: "Damascénská růže, pivoňka",
    base: "Pačuli, ambroxan",
    prices: [420, 940, 1390, 2090],
  },
  {
    id: "mech",
    name: "Lesní ticho",
    c1: "#b5d6a0",
    c2: "#4c7a4a",
    image: "https://images.unsplash.com/photo-1654524437221-2903a6cdb371?auto=format&fit=crop&w=1400&q=85",
    desc: "Vůně vlhkého lesa po dešti. Zemitá, klidná a trochu tajemná.",
    top: "Fíkový list, bazalka",
    heart: "Mech, vetiver",
    base: "Dubový mech, kožené akordy",
    prices: [430, 960, 1420, 2140],
  },
];

let current = scents[0];
let sizeIdx = 1;
let cartCount = 0;

// Mobilní menu
const nav = $("#nav");
const toggle = $(".nav-toggle");

toggle.addEventListener("click", () => {
  toggle.setAttribute(
    "aria-expanded",
    String(nav.classList.toggle("open"))
  );
});

$$("a", nav).forEach((a) => {
  a.addEventListener("click", () => nav.classList.remove("open"));
});

// Oznámení
let toastTimer;

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    t.classList.remove("show");
  }, 2200);
}

// Barvy podle vybraného parfému
function setColors(el, s) {
  el.style.setProperty("--c1", s.c1);
  el.style.setProperty("--c2", s.c2);
}

// Zobrazení vybraného parfému
function renderScent() {
  const s = current;

  setColors($("#showcase"), s);

  const photo = $("#sc-photo");

  photo.src = s.image;
  photo.alt = `Parfém ${s.name} – produktová fotografie`;

  $("#sc-photo-caption").textContent = `MLHA · ${s.name}`;
  $("#sc-name").textContent = s.name;
  $("#sc-desc").textContent = s.desc;
  $("#sc-top").textContent = s.top;
  $("#sc-heart").textContent = s.heart;
  $("#sc-base").textContent = s.base;
  $("#sc-price").textContent = fmt(s.prices[sizeIdx]);

  $$(".scent-tab").forEach((b) => {
    b.setAttribute(
      "aria-selected",
      String(b.dataset.id === s.id)
    );
  });

  $$(".size-btn").forEach((b, i) => {
    b.setAttribute("aria-pressed", String(i === sizeIdx));
  });
}

// Výběr konkrétní vůně
function selectScent(id) {
  current = scents.find((s) => s.id === id);
  renderScent();
}

// Vytvoření tlačítek pro výběr parfému
const tabs = $("#scent-tabs");

scents.forEach((s) => {
  const b = document.createElement("button");

  b.className = "scent-tab";
  b.setAttribute("role", "tab");
  b.dataset.id = s.id;

  b.innerHTML = `
    <i style="background:linear-gradient(135deg,${s.c1},${s.c2})"></i>
    ${s.name}
  `;

  b.addEventListener("click", () => selectScent(s.id));

  tabs.appendChild(b);
});

// Výběr velikosti parfému
const sizeBox = $("#size-options");

SIZES.forEach((ml, i) => {
  const b = document.createElement("button");

  b.className = "size-btn";
  b.textContent = `${ml} ml`;

  b.addEventListener("click", () => {
    sizeIdx = i;
    renderScent();
  });

  sizeBox.appendChild(b);
});

// Přidání do košíku
$("#add-cart").addEventListener("click", () => {
  cartCount++;

  $("#cart-count").textContent = cartCount;

  toast(`${current.name} ${SIZES[sizeIdx]} ml je v košíku`);
});

// První zobrazení parfému
renderScent();

// Ceník generovaný ze stejných dat
$("#price-table").innerHTML =
  `<thead>
    <tr>
      <th>Vůně</th>
      ${SIZES.map((s) => `<th>${s} ml</th>`).join("")}
    </tr>
  </thead>
  <tbody>` +
  scents.map((s) => `
    <tr>
      <td>${s.name}</td>
      ${s.prices.map((p) => `<td>${fmt(p)}</td>`).join("")}
    </tr>
  `).join("") +
  "</tbody>";

// Poradce při výběru vůně
const questions = [
  {
    q: "Kdy budete parfém nosit nejčastěji?",
    a: [
      ["Do práce a přes den", "fresh"],
      ["Na večer a do společnosti", "warm"],
      ["Na víkend v přírodě", "wild"]
    ]
  },
  {
    q: "Která vůně vás láká nejvíc?",
    a: [
      ["Citrus a čerstvý vzduch", "fresh"],
      ["Květiny a jemná sladkost", "floral"],
      ["Dřevo, mech a země", "wild"],
      ["Vanilka a koření", "warm"]
    ]
  },
  {
    q: "Jak má parfém působit?",
    a: [
      ["Nenápadně, čistě", "fresh"],
      ["Elegantně, romanticky", "floral"],
      ["Hřejivě, smyslně", "warm"],
      ["Klidně, tajemně", "wild"]
    ]
  }
];

const mapTo = {
  fresh: "led",
  warm: "jantar",
  floral: "ruze",
  wild: "mech"
};

let step = 0;
let score = {};

function renderStep() {
  const q = questions[step];

  $("#finder-step").hidden = false;
  $("#finder-result").hidden = true;

  $("#finder-step").innerHTML = `
    <p class="finder-progress">
      Otázka ${step + 1} ze ${questions.length}
    </p>

    <p class="finder-q">${q.q}</p>

    <div class="choices">
      ${q.a.map(([t, k]) => `
        <button class="choice" data-k="${k}">
          ${t}
        </button>
      `).join("")}
    </div>
  `;
}

$("#finder-step").addEventListener("click", (e) => {
  const btn = e.target.closest(".choice");

  if (!btn) return;

  score[btn.dataset.k] = (score[btn.dataset.k] || 0) + 1;

  step++;

  if (step < questions.length) {
    renderStep();
  } else {
    showResult();
  }
});

function showResult() {
  const best = Object.entries(score)
    .sort((a, b) => b[1] - a[1])[0][0];

  const s = scents.find((x) => x.id === mapTo[best]);

  $("#finder-step").hidden = true;

  const res = $("#finder-result");

  res.hidden = false;

  res.innerHTML = `
    <p class="finder-progress">Doporučujeme</p>

    <h3>${s.name}</h3>

    <p>${s.desc}</p>

    <a class="btn btn-solid" href="#parfemy" id="go-scent">
      Zobrazit vůni
    </a>

    <button class="btn btn-line" id="restart">
      Zkusit znovu
    </button>
  `;

  $("#go-scent").addEventListener("click", () => {
    selectScent(s.id);
  });

  $("#restart").addEventListener("click", () => {
    step = 0;
    score = {};
    renderStep();
  });
}

renderStep();

// Kontaktní formulář
const rules = {
  name: (v) => (
    v.trim().length < 2
      ? "Vyplňte jméno."
      : ""
  ),

  email: (v) => (
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
      ? ""
      : "Zadejte platný e-mail, například jana@email.cz."
  ),

  message: (v) => (
    v.trim().length < 10
      ? "Napište alespoň 10 znaků."
      : ""
  ),
};

const form = $("#contact-form");

function validate(f) {
  const msg = rules[f.name](f.value);

  f.classList.toggle("invalid", Boolean(msg));

  $(`.error[data-for="${f.name}"]`, form).textContent = msg;

  return !msg;
}

$$("input, textarea", form).forEach((f) => {
  f.addEventListener("blur", () => validate(f));
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!$$("input, textarea", form).map(validate).every(Boolean)) {
    return;
  }

  // Zde napojte odeslání na server nebo službu typu Formspree.
  $("#c-status").textContent =
    "Zpráva odeslána. Ozveme se do jednoho pracovního dne.";

  form.reset();
});

// Aktuální rok v patičce
$("#year").textContent = new Date().getFullYear();
