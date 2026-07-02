/* =========================================================
   TRIVIA ARENA — GAME LOGIC
   ========================================================= */

/* ---------- 1. QUESTION BANK (100 questions, 20 per category) ---------- */
const QUESTION_BANK = [
  // ---------------- GEOGRAPHY (20) ----------------
  { category: "Geography", question: "Which is the largest country in the world by land area?", choices: ["Canada", "China", "Russia", "USA"], answer: "Russia" },
  { category: "Geography", question: "What is the capital city of Australia?", choices: ["Sydney", "Melbourne", "Canberra", "Perth"], answer: "Canberra" },
  { category: "Geography", question: "Which river is traditionally considered the longest in the world?", choices: ["Amazon", "Nile", "Yangtze", "Mississippi"], answer: "Nile" },
  { category: "Geography", question: "The Sahara Desert is located on which continent?", choices: ["Asia", "Africa", "Australia", "South America"], answer: "Africa" },
  { category: "Geography", question: "Which is the smallest country in the world?", choices: ["Monaco", "San Marino", "Vatican City", "Liechtenstein"], answer: "Vatican City" },
  { category: "Geography", question: "Mount Everest sits mainly on the border of which country?", choices: ["India", "Nepal", "Bhutan", "Pakistan"], answer: "Nepal" },
  { category: "Geography", question: "What is the capital of Canada?", choices: ["Toronto", "Vancouver", "Ottawa", "Montreal"], answer: "Ottawa" },
  { category: "Geography", question: "The Amazon Rainforest is located mostly in which country?", choices: ["Peru", "Colombia", "Brazil", "Venezuela"], answer: "Brazil" },
  { category: "Geography", question: "How many continents are there on Earth?", choices: ["5", "6", "7", "8"], answer: "7" },
  { category: "Geography", question: "What is the capital city of Japan?", choices: ["Osaka", "Kyoto", "Tokyo", "Nagoya"], answer: "Tokyo" },
  { category: "Geography", question: "The Great Barrier Reef is located off the coast of which country?", choices: ["Thailand", "Australia", "Indonesia", "Philippines"], answer: "Australia" },
  { category: "Geography", question: "What is the capital of Egypt?", choices: ["Alexandria", "Giza", "Cairo", "Luxor"], answer: "Cairo" },
  { category: "Geography", question: "Which strait separates Europe from Africa?", choices: ["Strait of Hormuz", "Strait of Gibraltar", "Bosphorus Strait", "Bering Strait"], answer: "Strait of Gibraltar" },
  { category: "Geography", question: "Which is the largest ocean on Earth?", choices: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: "Pacific" },
  { category: "Geography", question: "What is the capital of Brazil?", choices: ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador"], answer: "Brasília" },
  { category: "Geography", question: "Which country is known as the 'Land of the Rising Sun'?", choices: ["China", "South Korea", "Japan", "Thailand"], answer: "Japan" },
  { category: "Geography", question: "The Andes mountain range is located mainly in which continent?", choices: ["North America", "South America", "Europe", "Asia"], answer: "South America" },
  { category: "Geography", question: "What is the capital of France?", choices: ["Marseille", "Lyon", "Paris", "Nice"], answer: "Paris" },
  { category: "Geography", question: "Which country recently became the most populous nation in the world?", choices: ["China", "India", "USA", "Indonesia"], answer: "India" },
  { category: "Geography", question: "The Dead Sea lies on the border of Jordan and which other country?", choices: ["Syria", "Israel", "Lebanon", "Iraq"], answer: "Israel" },

  // ---------------- HISTORY (20) ----------------
  { category: "History", question: "In which year did World War II end?", choices: ["1943", "1944", "1945", "1946"], answer: "1945" },
  { category: "History", question: "Who was the first President of the United States?", choices: ["Thomas Jefferson", "John Adams", "George Washington", "Benjamin Franklin"], answer: "George Washington" },
  { category: "History", question: "In which year did the Berlin Wall fall?", choices: ["1987", "1989", "1991", "1993"], answer: "1989" },
  { category: "History", question: "The ancient pyramids of Giza were built by which civilization?", choices: ["Romans", "Greeks", "Egyptians", "Mesopotamians"], answer: "Egyptians" },
  { category: "History", question: "In which year did the French Revolution begin?", choices: ["1776", "1789", "1799", "1804"], answer: "1789" },
  { category: "History", question: "In which year did the Titanic sink?", choices: ["1905", "1912", "1918", "1923"], answer: "1912" },
  { category: "History", question: "Who is traditionally credited with discovering America in 1492?", choices: ["Ferdinand Magellan", "Vasco da Gama", "Christopher Columbus", "Amerigo Vespucci"], answer: "Christopher Columbus" },
  { category: "History", question: "In which year did World War I begin?", choices: ["1912", "1913", "1914", "1915"], answer: "1914" },
  { category: "History", question: "The Great Wall was primarily built to protect which country?", choices: ["Japan", "Mongolia", "China", "Korea"], answer: "China" },
  { category: "History", question: "Cleopatra was the queen of which ancient civilization?", choices: ["Rome", "Greece", "Egypt", "Persia"], answer: "Egypt" },
  { category: "History", question: "In which year was the U.S. Declaration of Independence signed?", choices: ["1774", "1775", "1776", "1777"], answer: "1776" },
  { category: "History", question: "The Cold War was primarily a standoff between the USA and which nation?", choices: ["China", "Germany", "Soviet Union", "Japan"], answer: "Soviet Union" },
  { category: "History", question: "The Renaissance movement began in which country?", choices: ["France", "Spain", "Italy", "Germany"], answer: "Italy" },
  { category: "History", question: "Who was Britain's Prime Minister for most of World War II?", choices: ["Neville Chamberlain", "Winston Churchill", "Clement Attlee", "Anthony Eden"], answer: "Winston Churchill" },
  { category: "History", question: "Rome was the capital of which ancient empire?", choices: ["Greek Empire", "Roman Empire", "Persian Empire", "Ottoman Empire"], answer: "Roman Empire" },
  { category: "History", question: "In which year was the Magna Carta signed?", choices: ["1066", "1215", "1348", "1492"], answer: "1215" },
  { category: "History", question: "Who was the first human to walk on the Moon?", choices: ["Buzz Aldrin", "Yuri Gagarin", "Neil Armstrong", "John Glenn"], answer: "Neil Armstrong" },
  { category: "History", question: "The Industrial Revolution began in which country?", choices: ["USA", "France", "Britain", "Germany"], answer: "Britain" },
  { category: "History", question: "In which year did the attack on Pearl Harbor occur?", choices: ["1939", "1940", "1941", "1942"], answer: "1941" },
  { category: "History", question: "Which British Prime Minister was known as the 'Iron Lady'?", choices: ["Theresa May", "Margaret Thatcher", "Angela Merkel", "Indira Gandhi"], answer: "Margaret Thatcher" },

  // ---------------- SCIENCE (20) ----------------
  { category: "Science", question: "What is the chemical symbol for gold?", choices: ["Go", "Gd", "Au", "Ag"], answer: "Au" },
  { category: "Science", question: "Which planet is closest to the Sun?", choices: ["Venus", "Earth", "Mercury", "Mars"], answer: "Mercury" },
  { category: "Science", question: "How many bones are in the adult human body?", choices: ["186", "196", "206", "216"], answer: "206" },
  { category: "Science", question: "Approximately how fast does light travel per second?", choices: ["150,000 km", "300,000 km", "450,000 km", "600,000 km"], answer: "300,000 km" },
  { category: "Science", question: "What is the chemical formula for water?", choices: ["CO2", "H2O", "O2", "NaCl"], answer: "H2O" },
  { category: "Science", question: "Which force pulls objects toward the Earth?", choices: ["Magnetism", "Friction", "Gravity", "Tension"], answer: "Gravity" },
  { category: "Science", question: "Which organelle is known as the 'powerhouse of the cell'?", choices: ["Nucleus", "Ribosome", "Mitochondria", "Golgi apparatus"], answer: "Mitochondria" },
  { category: "Science", question: "Which is the largest planet in our solar system?", choices: ["Saturn", "Jupiter", "Neptune", "Uranus"], answer: "Jupiter" },
  { category: "Science", question: "What is the chemical symbol for sodium?", choices: ["So", "Sd", "Na", "S"], answer: "Na" },
  { category: "Science", question: "Which gas do plants primarily absorb for photosynthesis?", choices: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], answer: "Carbon dioxide" },
  { category: "Science", question: "How many chromosomes are typically found in human cells?", choices: ["23", "42", "46", "48"], answer: "46" },
  { category: "Science", question: "Who developed the theory of relativity?", choices: ["Isaac Newton", "Niels Bohr", "Albert Einstein", "Galileo Galilei"], answer: "Albert Einstein" },
  { category: "Science", question: "What is the smallest basic unit of matter called?", choices: ["Molecule", "Atom", "Cell", "Electron"], answer: "Atom" },
  { category: "Science", question: "At what temperature (Celsius) does water boil at sea level?", choices: ["90°C", "95°C", "100°C", "110°C"], answer: "100°C" },
  { category: "Science", question: "Which planet is known as the 'Red Planet'?", choices: ["Venus", "Mars", "Jupiter", "Saturn"], answer: "Mars" },
  { category: "Science", question: "Which gas makes up the majority of Earth's atmosphere?", choices: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], answer: "Nitrogen" },
  { category: "Science", question: "What is the scientific study of living organisms called?", choices: ["Geology", "Biology", "Chemistry", "Physics"], answer: "Biology" },
  { category: "Science", question: "Which organ in the human body is primarily responsible for pumping blood?", choices: ["Lungs", "Liver", "Heart", "Kidney"], answer: "Heart" },
  { category: "Science", question: "At what temperature (Celsius) does water freeze?", choices: ["-10°C", "0°C", "5°C", "10°C"], answer: "0°C" },
  { category: "Science", question: "Which scientist proposed the theory of evolution by natural selection?", choices: ["Gregor Mendel", "Charles Darwin", "Louis Pasteur", "Carl Linnaeus"], answer: "Charles Darwin" },

  // ---------------- SPORTS (20) ----------------
  { category: "Sports", question: "Which sport is known as 'The Beautiful Game'?", choices: ["Basketball", "Football (Soccer)", "Cricket", "Rugby"], answer: "Football (Soccer)" },
  { category: "Sports", question: "How many players are on a football (soccer) team on the field at once?", choices: ["9", "10", "11", "12"], answer: "11" },
  { category: "Sports", question: "The Olympic Games are held every how many years?", choices: ["2", "3", "4", "5"], answer: "4" },
  { category: "Sports", question: "Which sport is played at Wimbledon?", choices: ["Badminton", "Table Tennis", "Tennis", "Squash"], answer: "Tennis" },
  { category: "Sports", question: "Which country won the FIFA World Cup in 2022?", choices: ["France", "Brazil", "Argentina", "Germany"], answer: "Argentina" },
  { category: "Sports", question: "How many rings are on the Olympic flag?", choices: ["4", "5", "6", "7"], answer: "5" },
  { category: "Sports", question: "How many players from each team are on the court in basketball?", choices: ["4", "5", "6", "7"], answer: "5" },
  { category: "Sports", question: "Michael Jordan is a legendary player of which sport?", choices: ["Baseball", "Basketball", "American Football", "Golf"], answer: "Basketball" },
  { category: "Sports", question: "The Tour de France is a famous race in which sport?", choices: ["Running", "Cycling", "Swimming", "Motor Racing"], answer: "Cycling" },
  { category: "Sports", question: "The Winter Olympics are held every how many years?", choices: ["2", "3", "4", "5"], answer: "4" },
  { category: "Sports", question: "Which sport is played using a shuttlecock?", choices: ["Tennis", "Squash", "Badminton", "Table Tennis"], answer: "Badminton" },
  { category: "Sports", question: "How many players are on a cricket team?", choices: ["9", "10", "11", "12"], answer: "11" },
  { category: "Sports", question: "Judo, a popular combat sport, originated in which country?", choices: ["China", "South Korea", "Japan", "Thailand"], answer: "Japan" },
  { category: "Sports", question: "Which sport is often called 'America's pastime'?", choices: ["Basketball", "Baseball", "American Football", "Ice Hockey"], answer: "Baseball" },
  { category: "Sports", question: "What is the typical maximum number of rounds in a professional boxing match?", choices: ["8", "10", "12", "15"], answer: "12" },
  { category: "Sports", question: "In which sport is the term 'love' used to mean a score of zero?", choices: ["Golf", "Tennis", "Cricket", "Badminton"], answer: "Tennis" },
  { category: "Sports", question: "In golf, what is the term for a score of one stroke under par?", choices: ["Eagle", "Bogey", "Birdie", "Albatross"], answer: "Birdie" },
  { category: "Sports", question: "Which country hosted the 2016 Summer Olympics?", choices: ["China", "United Kingdom", "Brazil", "Russia"], answer: "Brazil" },
  { category: "Sports", question: "How many players are on a volleyball team on the court?", choices: ["5", "6", "7", "8"], answer: "6" },
  { category: "Sports", question: "Lionel Messi is world-famous for playing which sport?", choices: ["Basketball", "Football (Soccer)", "Tennis", "Cricket"], answer: "Football (Soccer)" },

  // ---------------- LITERATURE (20) ----------------
  { category: "Literature", question: "Who wrote 'Romeo and Juliet'?", choices: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Jane Austen"], answer: "William Shakespeare" },
  { category: "Literature", question: "Who is the author of the Harry Potter book series?", choices: ["J.R.R. Tolkien", "J.K. Rowling", "Suzanne Collins", "C.S. Lewis"], answer: "J.K. Rowling" },
  { category: "Literature", question: "Who wrote the novel '1984'?", choices: ["Aldous Huxley", "Ray Bradbury", "George Orwell", "H.G. Wells"], answer: "George Orwell" },
  { category: "Literature", question: "Who wrote 'Pride and Prejudice'?", choices: ["Emily Brontë", "Jane Austen", "Virginia Woolf", "Mary Shelley"], answer: "Jane Austen" },
  { category: "Literature", question: "Who is the author of 'The Great Gatsby'?", choices: ["Ernest Hemingway", "F. Scott Fitzgerald", "John Steinbeck", "William Faulkner"], answer: "F. Scott Fitzgerald" },
  { category: "Literature", question: "Who wrote 'To Kill a Mockingbird'?", choices: ["Harper Lee", "Toni Morrison", "Alice Walker", "Flannery O'Connor"], answer: "Harper Lee" },
  { category: "Literature", question: "The epic poem 'The Odyssey' is attributed to which ancient poet?", choices: ["Virgil", "Homer", "Sophocles", "Ovid"], answer: "Homer" },
  { category: "Literature", question: "Who wrote the novel 'War and Peace'?", choices: ["Fyodor Dostoevsky", "Anton Chekhov", "Leo Tolstoy", "Ivan Turgenev"], answer: "Leo Tolstoy" },
  { category: "Literature", question: "Who created the fictional detective Sherlock Holmes?", choices: ["Agatha Christie", "Arthur Conan Doyle", "Wilkie Collins", "Edgar Allan Poe"], answer: "Arthur Conan Doyle" },
  { category: "Literature", question: "Who wrote 'The Lord of the Rings' trilogy?", choices: ["C.S. Lewis", "George R.R. Martin", "J.R.R. Tolkien", "Terry Pratchett"], answer: "J.R.R. Tolkien" },
  { category: "Literature", question: "Who is the author of 'Moby-Dick'?", choices: ["Nathaniel Hawthorne", "Herman Melville", "Mark Twain", "Henry James"], answer: "Herman Melville" },
  { category: "Literature", question: "Who wrote the play 'Hamlet'?", choices: ["Christopher Marlowe", "Ben Jonson", "William Shakespeare", "Oscar Wilde"], answer: "William Shakespeare" },
  { category: "Literature", question: "Who wrote 'Don Quixote'?", choices: ["Miguel de Cervantes", "Gabriel García Márquez", "Jorge Luis Borges", "Pablo Neruda"], answer: "Miguel de Cervantes" },
  { category: "Literature", question: "Who wrote 'The Chronicles of Narnia' series?", choices: ["J.R.R. Tolkien", "Roald Dahl", "C.S. Lewis", "Philip Pullman"], answer: "C.S. Lewis" },
  { category: "Literature", question: "Who is the author of 'Frankenstein'?", choices: ["Bram Stoker", "Mary Shelley", "Emily Brontë", "Ann Radcliffe"], answer: "Mary Shelley" },
  { category: "Literature", question: "Who wrote 'A Tale of Two Cities'?", choices: ["Charles Dickens", "Thomas Hardy", "George Eliot", "Wilkie Collins"], answer: "Charles Dickens" },
  { category: "Literature", question: "Who is the author of 'The Catcher in the Rye'?", choices: ["J.D. Salinger", "Jack Kerouac", "Kurt Vonnegut", "John Updike"], answer: "J.D. Salinger" },
  { category: "Literature", question: "Who wrote 'Alice's Adventures in Wonderland'?", choices: ["Lewis Carroll", "Roald Dahl", "A.A. Milne", "J.M. Barrie"], answer: "Lewis Carroll" },
  { category: "Literature", question: "Who wrote 'Crime and Punishment'?", choices: ["Leo Tolstoy", "Fyodor Dostoevsky", "Anton Chekhov", "Nikolai Gogol"], answer: "Fyodor Dostoevsky" },
  { category: "Literature", question: "Who wrote 'The Little Prince'?", choices: ["Jules Verne", "Antoine de Saint-Exupéry", "Albert Camus", "Victor Hugo"], answer: "Antoine de Saint-Exupéry" },
];

/* Category icon + css-class lookup */
const CATEGORY_META = {
  Geography: { icon: "fa-earth-americas", cls: "cat-Geography", color: "var(--c-geo)" },
  History:   { icon: "fa-scroll",         cls: "cat-History",   color: "var(--c-his)" },
  Science:   { icon: "fa-flask",          cls: "cat-Science",   color: "var(--c-sci)" },
  Sports:    { icon: "fa-futbol",         cls: "cat-Sports",    color: "var(--c-spo)" },
  Literature:{ icon: "fa-book-open",      cls: "cat-Literature",color: "var(--c-lit)" },
};

const QUESTIONS_PER_TEAM = 10;
const TIME_PER_QUESTION = 30;
const POINTS_CORRECT = 10;
const POINTS_JOKER_CORRECT = 20;
const STORAGE_KEY = "triviaArenaSave_v1";

/* ---------- 2. GAME STATE ---------- */
let state = null; // populated by initNewGame() or loadSavedGame()
let timerInterval = null;
let timeLeft = TIME_PER_QUESTION;
let answerLocked = false;
let jokerActiveThisQuestion = false;

/* ---------- 3. DOM REFERENCES ---------- */
const el = (id) => document.getElementById(id);

const screens = {
  loading: el("loading-screen"),
  start: el("start-screen"),
  quiz: el("quiz-screen"),
  winner: el("winner-screen"),
};

/* ---------- 4. UTILITIES ---------- */
function shuffle(array) {
  const arr = array.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function showScreen(name) {
  Object.values(screens).forEach((s) => s.classList.add("hidden"));
  screens[name].classList.remove("hidden");
}

function announce(msg) {
  el("sr-announcer").textContent = msg;
}

function attachRipple(button) {
  button.addEventListener("click", (e) => {
    const rect = button.getBoundingClientRect();
    const circle = document.createElement("span");
    const size = Math.max(rect.width, rect.height);
    circle.className = "ripple-circle";
    circle.style.width = circle.style.height = `${size}px`;
    circle.style.left = `${e.clientX - rect.left - size / 2}px`;
    circle.style.top = `${e.clientY - rect.top - size / 2}px`;
    button.appendChild(circle);
    setTimeout(() => circle.remove(), 650);
  });
}
document.querySelectorAll(".ripple").forEach(attachRipple);

/* ---------- 5. GAME INITIALIZATION ---------- */
function buildQuestionAssignments() {
  // Pick 30 unique questions total (10 per team, no duplicates across teams)
  const shuffled = shuffle(QUESTION_BANK);
  const totalNeeded = QUESTIONS_PER_TEAM * 3;
  const pool = shuffled.slice(0, Math.min(totalNeeded, shuffled.length));
  return [
    pool.slice(0, QUESTIONS_PER_TEAM),
    pool.slice(QUESTIONS_PER_TEAM, QUESTIONS_PER_TEAM * 2),
    pool.slice(QUESTIONS_PER_TEAM * 2, QUESTIONS_PER_TEAM * 3),
  ];
}

function initNewGame() {
  const names = [
    el("team1-name").value.trim() || "Team 1",
    el("team2-name").value.trim() || "Team 2",
    el("team3-name").value.trim() || "Team 3",
  ];
  const questionSets = buildQuestionAssignments();

  state = {
    teams: names.map((name, i) => ({
      name,
      score: 0,
      jokerUsed: false,
      questions: questionSets[i].map((q) => ({
        ...q,
        // pre-shuffle answer order once, store to keep consistent across renders
        shuffledChoices: shuffle(q.choices),
      })),
      currentIndex: 0,
      finished: false,
    })),
    currentTeam: 0,
  };
  saveGame();
}

function saveGame() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    /* localStorage may be unavailable — fail silently, game still works */
  }
}

function loadSavedGame() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

function clearSavedGame() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) { /* ignore */ }
}

/* ---------- 6. START SCREEN LOGIC ---------- */
function initStartScreen() {
  const saved = loadSavedGame();
  if (saved && !isGameComplete(saved)) {
    el("resume-banner").classList.remove("hidden");
  }

  el("start-btn").addEventListener("click", () => {
    initNewGame();
    beginQuizScreen();
  });

  el("resume-btn").addEventListener("click", () => {
    state = loadSavedGame();
    if (!state) return initNewGame(), beginQuizScreen();
    beginQuizScreen();
  });

  el("discard-btn").addEventListener("click", () => {
    clearSavedGame();
    el("resume-banner").classList.add("hidden");
  });
}

function isGameComplete(s) {
  return s.teams.every((t) => t.finished);
}

/* ---------- 7. QUIZ SCREEN FLOW ---------- */
function beginQuizScreen() {
  showScreen("quiz");
  renderScoreboard();
  loadQuestion();
}

function getActiveTeam() {
  return state.teams[state.currentTeam];
}

function advanceToNextTeamIfNeeded() {
  // Mark current team finished if they've answered all questions
  const team = getActiveTeam();
  if (team.currentIndex >= team.questions.length) {
    team.finished = true;
  }

  if (state.teams.every((t) => t.finished)) {
    return "GAME_OVER";
  }

  if (team.finished) {
    // Move to next team that isn't finished
    let next = (state.currentTeam + 1) % state.teams.length;
    let guard = 0;
    while (state.teams[next].finished && guard < state.teams.length) {
      next = (next + 1) % state.teams.length;
      guard++;
    }
    state.currentTeam = next;
  }
  return "CONTINUE";
}

function loadQuestion() {
  answerLocked = false;
  jokerActiveThisQuestion = false;

  const team = getActiveTeam();
  const q = team.questions[team.currentIndex];

  // Update meta
  el("current-team-name").textContent = team.name;
  const remainingTotal = state.teams.reduce(
    (sum, t) => sum + (t.questions.length - t.currentIndex) - (t.finished ? 0 : 0),
    0
  );
  el("q-index").textContent = team.currentIndex + 1;
  el("q-total").textContent = team.questions.length;
  el("q-remaining").textContent = remainingTotal;

  // Progress bar reflects this team's progress through their 10 questions
  const pct = (team.currentIndex / team.questions.length) * 100;
  el("progress-fill").style.width = `${pct}%`;

  // Category badge
  const meta = CATEGORY_META[q.category];
  const badge = el("cat-badge");
  badge.className = `cat-badge ${meta.cls}`;
  el("cat-badge-icon").className = `fa-solid ${meta.icon}`;
  el("cat-badge-text").textContent = q.category;

  // Question text
  el("question-text").textContent = q.question;

  // Answers
  const grid = el("answers-grid");
  grid.innerHTML = "";
  const letters = ["A", "B", "C", "D"];
  q.shuffledChoices.forEach((choice, idx) => {
    const card = document.createElement("button");
    card.className = "answer-card";
    card.setAttribute("data-answer", choice);
    card.innerHTML = `<span class="answer-letter">${letters[idx]}</span><span>${escapeHtml(choice)}</span>`;
    card.addEventListener("click", () => selectAnswer(card));
    grid.appendChild(card);
  });

  // Joker button
  const jokerBtn = el("joker-btn");
  jokerBtn.disabled = team.jokerUsed;
  jokerBtn.classList.toggle("hidden", false);
  jokerBtn.innerHTML = team.jokerUsed
    ? `<i class="fa-solid fa-hat-wizard"></i> Joker Used`
    : `<i class="fa-solid fa-hat-wizard"></i> Use Joker <span class="joker-pts">(x2 points)</span>`;

  // Buttons state
  el("submit-btn").disabled = true;
  el("submit-btn").classList.remove("hidden");
  el("next-btn").classList.add("hidden");

  renderScoreboard();
  startTimer();
  announce(`Question ${team.currentIndex + 1} for ${team.name}: ${q.question}`);
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* ---------- 8. ANSWER SELECTION ---------- */
let selectedCard = null;

function selectAnswer(card) {
  if (answerLocked) return;
  document.querySelectorAll(".answer-card").forEach((c) => c.classList.remove("selected"));
  card.classList.add("selected");
  selectedCard = card;
  el("submit-btn").disabled = false;
}

el("submit-btn").addEventListener("click", () => {
  if (!selectedCard || answerLocked) return;
  submitAnswer(selectedCard.getAttribute("data-answer"));
});

function submitAnswer(chosenAnswer) {
  if (answerLocked) return;
  answerLocked = true;
  stopTimer();

  const team = getActiveTeam();
  const q = team.questions[team.currentIndex];
  const isCorrect = chosenAnswer === q.answer;

  // Reveal correctness on all cards
  document.querySelectorAll(".answer-card").forEach((card) => {
    card.disabled = true;
    const val = card.getAttribute("data-answer");
    if (val === q.answer) card.classList.add("correct");
    else if (val === chosenAnswer && !isCorrect) card.classList.add("wrong");
  });

  const pointsEarned = isCorrect ? (jokerActiveThisQuestion ? POINTS_JOKER_CORRECT : POINTS_CORRECT) : 0;
  updateScore(state.currentTeam, pointsEarned);

  announce(isCorrect ? `Correct! +${pointsEarned} points.` : `Incorrect. The correct answer was ${q.answer}.`);

  el("submit-btn").classList.add("hidden");
  el("next-btn").classList.remove("hidden");
  el("joker-btn").disabled = true;

  saveGame();
}

/* ---------- 9. TIMER ---------- */
const RING_CIRCUMFERENCE = 2 * Math.PI * 45;

function startTimer() {
  stopTimer();
  timeLeft = TIME_PER_QUESTION;
  updateTimerUI();
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerUI();
    if (timeLeft <= 0) {
      stopTimer();
      if (!answerLocked) {
        submitAnswer(null); // no answer = wrong
      }
    }
  }, 1000);
}

function stopTimer() {
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = null;
}

function updateTimerUI() {
  el("timer-value").textContent = Math.max(timeLeft, 0);
  const ring = el("timer-ring-fg");
  const offset = RING_CIRCUMFERENCE * (1 - timeLeft / TIME_PER_QUESTION);
  ring.style.strokeDashoffset = offset;
  ring.classList.remove("warn", "danger");
  if (timeLeft <= 5) ring.classList.add("danger");
  else if (timeLeft <= 10) ring.classList.add("warn");
}

/* ---------- 10. JOKER ---------- */
el("joker-btn").addEventListener("click", () => {
  const team = getActiveTeam();
  if (team.jokerUsed || jokerActiveThisQuestion || answerLocked) return;

  jokerActiveThisQuestion = true;
  team.jokerUsed = true;
  el("joker-btn").disabled = true;
  el("joker-btn").innerHTML = `<i class="fa-solid fa-hat-wizard"></i> Joker Active!`;

  // Visual flash animation
  const flash = el("joker-flash");
  flash.classList.remove("show");
  void flash.offsetWidth; // restart animation
  flash.classList.add("show");

  renderScoreboard();
  saveGame();
});

/* ---------- 11. SCOREBOARD ---------- */
function updateScore(teamIndex, points) {
  const team = state.teams[teamIndex];
  team.score += points;
  const valueEl = el(`sb-score-${teamIndex}`);
  valueEl.textContent = team.score;
  if (points > 0) {
    valueEl.classList.remove("bump");
    void valueEl.offsetWidth;
    valueEl.classList.add("bump");
  }
}

function renderScoreboard() {
  state.teams.forEach((team, i) => {
    el(`sb-name-${i}`).textContent = team.name;
    el(`sb-score-${i}`).textContent = team.score;
    const jokerIcon = el(`sb-joker-${i}`);
    jokerIcon.classList.toggle("used", team.jokerUsed);
    jokerIcon.title = team.jokerUsed ? "Joker used" : "Joker available";

    const card = document.querySelector(`.score-card[data-team="${i}"]`);
    const isActive = i === state.currentTeam && !team.finished;
    card.classList.toggle("active", isActive);
    el(`sb-turn-${i}`).style.opacity = isActive ? "1" : "0";
  });
}

/* ---------- 12. NEXT QUESTION / GAME FLOW ---------- */
el("next-btn").addEventListener("click", () => {
  const team = getActiveTeam();
  team.currentIndex++;
  selectedCard = null;

  const result = advanceToNextTeamIfNeeded();
  saveGame();

  if (result === "GAME_OVER") {
    endGame();
  } else {
    loadQuestion();
  }
});

/* ---------- 13. RESTART ---------- */
function confirmRestart() {
  if (confirm("Restart the game? All current progress will be lost.")) {
    clearSavedGame();
    stopTimer();
    showScreen("start");
    el("resume-banner").classList.add("hidden");
  }
}
el("restart-btn").addEventListener("click", confirmRestart);
el("discard-btn"); // (already wired above)

/* ---------- 14. WINNER SCREEN ---------- */
function endGame() {
  stopTimer();
  showScreen("winner");

  const ranked = state.teams.slice().sort((a, b) => b.score - a.score);
  const podiumData = [ranked[0], ranked[1], ranked[2]];

  el("p1-name").textContent = podiumData[0]?.name ?? "—";
  el("p1-score").textContent = podiumData[0]?.score ?? 0;
  el("p2-name").textContent = podiumData[1]?.name ?? "—";
  el("p2-score").textContent = podiumData[1]?.score ?? 0;
  el("p3-name").textContent = podiumData[2]?.name ?? "—";
  el("p3-score").textContent = podiumData[2]?.score ?? 0;

  // Re-trigger podium rise animation
  document.querySelectorAll(".podium-block").forEach((b) => {
    b.style.animation = "none";
    void b.offsetWidth;
    b.style.animation = null;
  });

  clearSavedGame();
  launchConfetti();
}

el("play-again-btn").addEventListener("click", () => {
  stopConfetti();
  showScreen("start");
  el("resume-banner").classList.add("hidden");
  // Reset name inputs stay as-is so users can quickly replay with same teams
});

/* ---------- 15. CONFETTI (pure canvas, no libraries) ---------- */
let confettiCtx, confettiAnimId, confettiPieces = [];

function launchConfetti() {
  const canvas = el("confetti-canvas");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  confettiCtx = canvas.getContext("2d");

  const colors = ["#8B5CF6", "#EC4899", "#FFD166", "#2DD4BF", "#60A5FA", "#FB7185"];
  confettiPieces = Array.from({ length: 140 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * canvas.height * 0.5,
    w: 6 + Math.random() * 6,
    h: 10 + Math.random() * 8,
    color: colors[Math.floor(Math.random() * colors.length)],
    speedY: 2 + Math.random() * 3,
    speedX: -1.5 + Math.random() * 3,
    rotation: Math.random() * 360,
    rotationSpeed: -6 + Math.random() * 12,
  }));

  let elapsed = 0;
  const maxDuration = 6000;
  const start = performance.now();

  function frame(now) {
    elapsed = now - start;
    confettiCtx.clearRect(0, 0, canvas.width, canvas.height);
    confettiPieces.forEach((p) => {
      p.x += p.speedX;
      p.y += p.speedY;
      p.rotation += p.rotationSpeed;
      if (p.y > canvas.height + 20) {
        p.y = -20;
        p.x = Math.random() * canvas.width;
      }
      confettiCtx.save();
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate((p.rotation * Math.PI) / 180);
      confettiCtx.fillStyle = p.color;
      confettiCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      confettiCtx.restore();
    });
    if (elapsed < maxDuration) {
      confettiAnimId = requestAnimationFrame(frame);
    } else {
      confettiCtx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  confettiAnimId = requestAnimationFrame(frame);
}

function stopConfetti() {
  if (confettiAnimId) cancelAnimationFrame(confettiAnimId);
  if (confettiCtx) confettiCtx.clearRect(0, 0, confettiCtx.canvas.width, confettiCtx.canvas.height);
}

window.addEventListener("resize", () => {
  const canvas = el("confetti-canvas");
  if (!screens.winner.classList.contains("hidden")) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
});

/* ---------- 16. KEYBOARD SUPPORT ---------- */
document.addEventListener("keydown", (e) => {
  if (screens.quiz.classList.contains("hidden")) return;
  if (["1", "2", "3", "4"].includes(e.key)) {
    const idx = parseInt(e.key, 10) - 1;
    const cards = document.querySelectorAll(".answer-card");
    if (cards[idx] && !answerLocked) selectAnswer(cards[idx]);
  }
  if (e.key === "Enter") {
    if (!el("submit-btn").classList.contains("hidden") && !el("submit-btn").disabled) {
      el("submit-btn").click();
    } else if (!el("next-btn").classList.contains("hidden")) {
      el("next-btn").click();
    }
  }
});

/* ---------- 17. BOOTSTRAP ---------- */
window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".ripple").forEach(attachRipple);
  initStartScreen();

  setTimeout(() => {
    showScreen("start");
  }, 1400);
});
