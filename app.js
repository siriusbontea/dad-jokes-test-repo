const ILLUSTRATIONS = {
  alphabet: `<svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg" role="img"><rect width="280" height="180" rx="20" fill="#243556"/><text x="40" y="100" font-family="Georgia, serif" font-size="54" font-weight="700" fill="#f6c945">A–X</text><text x="150" y="100" font-family="Georgia, serif" font-size="54" font-weight="700" fill="#7ec8e3">Z</text><text x="40" y="140" font-family="sans-serif" font-size="18" fill="#a9b6d3">Missing: Y</text></svg>`,
  egg: `<svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="180" rx="20" fill="#243556"/><ellipse cx="110" cy="95" rx="42" ry="55" fill="#f7f1df"/><path d="M150 70c20-8 48-4 62 18" stroke="#f6c945" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="210" cy="55" r="10" fill="#f6c945"/><path d="M88 88c8 14 28 14 36 0" stroke="#1a2744" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`,
  book: `<svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="180" rx="20" fill="#243556"/><rect x="70" y="40" width="100" height="110" rx="8" fill="#7ec8e3"/><rect x="170" y="48" width="50" height="94" rx="6" fill="#f6c945"/><path d="M95 70h50M95 90h40M95 110h45" stroke="#1a2744" stroke-width="5" stroke-linecap="round"/><circle cx="210" cy="40" r="14" fill="#f4f7ff" opacity=".35"/></svg>`,
  pasta: `<svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="180" rx="20" fill="#243556"/><path d="M60 90c20-30 40 30 60 0s40 30 60 0 40 30 60 0" stroke="#f6c945" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M60 120c20-24 40 24 60 0s40 24 60 0 40 24 60 0" stroke="#7ec8e3" stroke-width="10" fill="none" stroke-linecap="round" opacity=".85"/><text x="96" y="50" font-family="sans-serif" font-size="16" fill="#a9b6d3">impasta</text></svg>`,
  dance: `<svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="180" rx="20" fill="#243556"/><circle cx="140" cy="48" r="18" fill="#f6c945"/><path d="M140 66v44M140 110l-28 36M140 110l28 36M112 84h56" stroke="#7ec8e3" stroke-width="8" stroke-linecap="round"/><circle cx="60" cy="140" r="8" fill="#f6c945"/><circle cx="220" cy="140" r="8" fill="#f6c945"/></svg>`,
  field: `<svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="180" rx="20" fill="#243556"/><rect x="40" y="110" width="200" height="36" rx="8" fill="#3d6b45"/><path d="M140 110v-54" stroke="#c28b4a" stroke-width="8" stroke-linecap="round"/><path d="M96 70h88l-12 28H108z" fill="#f6c945"/><circle cx="220" cy="46" r="16" fill="#f6c945" opacity=".85"/></svg>`,
  planet: `<svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="180" rx="20" fill="#243556"/><circle cx="140" cy="90" r="44" fill="#7ec8e3"/><ellipse cx="140" cy="90" rx="70" ry="18" fill="none" stroke="#f6c945" stroke-width="6"/><circle cx="70" cy="50" r="4" fill="#f4f7ff"/><circle cx="220" cy="60" r="3" fill="#f4f7ff"/><circle cx="200" cy="130" r="3.5" fill="#f4f7ff"/></svg>`,
  brows: `<svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="180" rx="20" fill="#243556"/><circle cx="140" cy="95" r="48" fill="#f6c945"/><path d="M108 68c10-18 28-18 38 0" stroke="#1a2744" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M148 68c10-18 28-18 38 0" stroke="#1a2744" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="122" cy="96" r="5" fill="#1a2744"/><circle cx="158" cy="96" r="5" fill="#1a2744"/><path d="M124 118c10 10 24 10 34 0" stroke="#1a2744" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`,
  stick: `<svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="180" rx="20" fill="#243556"/><rect x="55" y="82" width="170" height="22" rx="11" fill="#c28b4a"/><rect x="55" y="82" width="28" height="22" rx="11" fill="#8b5a2b"/><text x="100" y="60" font-family="sans-serif" font-size="18" fill="#a9b6d3">brown + sticky</text></svg>`,
  dog: `<svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="180" rx="20" fill="#243556"/><ellipse cx="140" cy="110" rx="55" ry="40" fill="#f6c945"/><circle cx="140" cy="70" r="34" fill="#f6c945"/><ellipse cx="108" cy="48" rx="12" ry="18" fill="#f6c945"/><ellipse cx="172" cy="48" rx="12" ry="18" fill="#f6c945"/><circle cx="128" cy="68" r="4" fill="#1a2744"/><circle cx="152" cy="68" r="4" fill="#1a2744"/><ellipse cx="140" cy="80" rx="8" ry="5" fill="#1a2744"/><text x="188" y="78" font-family="sans-serif" font-size="28" fill="#7ec8e3">…</text></svg>`,
  bicycle: `<svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="180" rx="20" fill="#243556"/><circle cx="90" cy="115" r="28" fill="none" stroke="#7ec8e3" stroke-width="7"/><circle cx="190" cy="115" r="28" fill="none" stroke="#7ec8e3" stroke-width="7"/><path d="M90 115l40-45h40l20 45M130 70l-20 45h50" stroke="#f6c945" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  coffee: `<svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="180" rx="20" fill="#243556"/><rect x="90" y="60" width="80" height="70" rx="12" fill="#f6c945"/><path d="M170 80h22a16 16 0 0 1 0 32h-22" fill="none" stroke="#f6c945" stroke-width="8"/><path d="M112 44c0 10 12 10 12 20M132 40c0 12 12 12 12 24" stroke="#7ec8e3" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`,
  calendar: `<svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="180" rx="20" fill="#243556"/><rect x="70" y="40" width="140" height="110" rx="14" fill="#7ec8e3"/><rect x="70" y="40" width="140" height="28" rx="14" fill="#f6c945"/><text x="112" y="110" font-family="Georgia, serif" font-size="36" font-weight="700" fill="#1a2744">30</text></svg>`,
  ghost: `<svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="180" rx="20" fill="#243556"/><path d="M95 130V78a45 45 0 0 1 90 0v52l-15-10-15 10-15-10-15 10-15-10z" fill="#f4f7ff"/><circle cx="125" cy="85" r="6" fill="#1a2744"/><circle cx="155" cy="85" r="6" fill="#1a2744"/></svg>`,
  math: `<svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg"><rect width="280" height="180" rx="20" fill="#243556"/><text x="48" y="105" font-family="Georgia, serif" font-size="48" fill="#f6c945">7 + 7</text><text x="170" y="105" font-family="Georgia, serif" font-size="48" fill="#7ec8e3">= ?</text></svg>`
};

const JOKES = [
  { setup: "I only know 25 letters of the alphabet.", punchline: "I don’t know y.", art: "alphabet" },
  { setup: "Why don’t eggs tell jokes?", punchline: "They’d crack each other up.", art: "egg" },
  { setup: "I’m reading a book about anti-gravity.", punchline: "It’s impossible to put down.", art: "book" },
  { setup: "What do you call a fake noodle?", punchline: "An impasta.", art: "pasta" },
  { setup: "I used to be addicted to the hokey pokey…", punchline: "But I turned myself around.", art: "dance" },
  { setup: "Why did the scarecrow win an award?", punchline: "He was outstanding in his field.", art: "field" },
  { setup: "How do you organize a space party?", punchline: "You planet.", art: "planet" },
  { setup: "I told my wife she was drawing her eyebrows too high.", punchline: "She looked surprised.", art: "brows" },
  { setup: "What’s brown and sticky?", punchline: "A stick.", art: "stick" },
  { setup: "I asked my dog what’s two minus two.", punchline: "He said nothing.", art: "dog" },
  { setup: "Why couldn’t the bicycle stand up by itself?", punchline: "It was two tired.", art: "bicycle" },
  { setup: "How does a penguin build its house?", punchline: "Igloos it together.", art: "coffee" },
  { setup: "What did the zero say to the eight?", punchline: "Nice belt.", art: "math" },
  { setup: "Why are ghosts bad at lying?", punchline: "Because you can see right through them.", art: "ghost" },
  { setup: "What’s a skeleton’s favorite instrument?", punchline: "The trom-bone.", art: "calendar" }
];

const setupEl = document.getElementById("setup");
const punchlineEl = document.getElementById("punchline");
const artEl = document.getElementById("art");
const revealEl = document.getElementById("reveal");
const placeholderEl = document.getElementById("placeholder");
const askBtn = document.getElementById("askBtn");
const nextBtn = document.getElementById("nextBtn");
const counterEl = document.getElementById("counter");

let index = 0;
let revealed = false;

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

let deck = shuffle(JOKES);

function showSetup() {
  const joke = deck[index];
  setupEl.textContent = joke.setup;
  punchlineEl.textContent = "";
  artEl.innerHTML = "";
  revealEl.classList.add("is-hidden");
  placeholderEl.classList.remove("is-hidden");
  placeholderEl.hidden = false;
  revealed = false;
  askBtn.disabled = false;
  askBtn.textContent = "Ask";
  counterEl.textContent = `Joke ${index + 1} of ${deck.length}`;
}

function revealJoke() {
  const joke = deck[index];
  artEl.innerHTML = ILLUSTRATIONS[joke.art] || ILLUSTRATIONS.alphabet;
  punchlineEl.textContent = joke.punchline;
  revealEl.classList.remove("is-hidden");
  placeholderEl.hidden = true;
  revealed = true;
  askBtn.disabled = true;
  askBtn.textContent = "Asked";
}

function nextJoke() {
  index = (index + 1) % deck.length;
  if (index === 0) deck = shuffle(JOKES);
  showSetup();
}

askBtn.addEventListener("click", () => {
  if (!revealed) revealJoke();
});

nextBtn.addEventListener("click", nextJoke);

showSetup();
