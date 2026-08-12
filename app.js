const JOKES = [
  { setup: "I only know 25 letters of the alphabet.", punchline: "I don’t know y.", image: "assets/jokes/alphabet.webp", alt: "Alphabet chalkboard missing the letter Y" },
  { setup: "Why don’t eggs tell jokes?", punchline: "They’d crack each other up.", image: "assets/jokes/egg.webp", alt: "Two eggs laughing until they crack" },
  { setup: "I’m reading a book about anti-gravity.", punchline: "It’s impossible to put down.", image: "assets/jokes/book.webp", alt: "A glowing book floating in anti-gravity" },
  { setup: "What do you call a fake noodle?", punchline: "An impasta.", image: "assets/jokes/pasta.webp", alt: "A noodle in a silly disguise" },
  { setup: "I used to be addicted to the hokey pokey…", punchline: "But I turned myself around.", image: "assets/jokes/dance.webp", alt: "A cheerful dancer turning around" },
  { setup: "Why did the scarecrow win an award?", punchline: "He was outstanding in his field.", image: "assets/jokes/field.webp", alt: "A scarecrow with a trophy in a field" },
  { setup: "How do you organize a space party?", punchline: "You planet.", image: "assets/jokes/planet.webp", alt: "A festive space party around a planet" },
  { setup: "I told my wife she was drawing her eyebrows too high.", punchline: "She looked surprised.", image: "assets/jokes/brows.webp", alt: "A surprised face with raised eyebrows" },
  { setup: "What’s brown and sticky?", punchline: "A stick.", image: "assets/jokes/stick.webp", alt: "A brown stick covered in sticky honey" },
  { setup: "I asked my dog what’s two minus two.", punchline: "He said nothing.", image: "assets/jokes/dog.webp", alt: "A dog with an empty thought bubble" },
  { setup: "Why couldn’t the bicycle stand up by itself?", punchline: "It was two tired.", image: "assets/jokes/bicycle.webp", alt: "An exhausted cartoon bicycle" },
  { setup: "How does a penguin build its house?", punchline: "Igloos it together.", image: "assets/jokes/penguin.webp", alt: "A penguin building an igloo" },
  { setup: "What did the zero say to the eight?", punchline: "Nice belt.", image: "assets/jokes/math.webp", alt: "Number zero complimenting eight’s belt" },
  { setup: "Why are ghosts bad at lying?", punchline: "Because you can see right through them.", image: "assets/jokes/ghost.webp", alt: "A translucent ghost you can see through" },
  { setup: "What’s a skeleton’s favorite instrument?", punchline: "The trom-bone.", image: "assets/jokes/skeleton.webp", alt: "A skeleton playing a trombone" }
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
  placeholderEl.hidden = false;
  revealed = false;
  askBtn.disabled = false;
  askBtn.textContent = "Ask";
  counterEl.textContent = `Joke ${index + 1} of ${deck.length}`;
  // Warm the next image into cache
  const preload = new Image();
  preload.src = joke.image;
}

function revealJoke() {
  const joke = deck[index];
  artEl.innerHTML = "";
  const img = document.createElement("img");
  img.src = joke.image;
  img.alt = joke.alt;
  img.loading = "eager";
  artEl.appendChild(img);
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
