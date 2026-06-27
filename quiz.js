// Utility: load audio as Blob URL so it works from file://
async function loadAudioBlob(path) {
  const response = await fetch(path);
  const blob = await response.blob();
  return URL.createObjectURL(blob);
}

// Quiz data
const quizQuestions = [
  {
    id: "beatles_1",
    round: "The Beatles",
    type: "audio-mcq",
    question: "Name the song from this Beatles intro.",
    media: "audio/q1_beatles_eight_days_a_week_intro.mp3",
    options: ["Eight Days a Week", "Ticket to Ride", "She Loves You", "I Should Have Known Better"],
    correctIndex: 0
  },
  {
    id: "beatles_2",
    round: "The Beatles",
    type: "audio-mcq",
    question: "Name the song from this Beatles intro.",
    media: "audio/q1_beatles_i_feel_fine_intro.mp3",
    options: ["I Feel Fine", "Day Tripper", "Paperback Writer", "You Can't Do That"],
    correctIndex: 0
  },
  {
    id: "beatles_3",
    round: "The Beatles",
    type: "audio-mcq",
    question: "Name the song from this Beatles intro.",
    media: "audio/q1_beatles_a_hard_days_night_intro.mp3",
    options: ["A Hard Day's Night", "Help!", "Can't Buy Me Love", "All My Loving"],
    correctIndex: 0
  },

  // ABBA
  {
    id: "abba_1",
    round: "ABBA",
    type: "audio-mcq",
    question: "Who is singing lead on this ABBA song?",
    media: "audio/q2_abba_chiquitita_snip.mp3",
    options: ["Agnetha", "Frida", "Both", "Neither"],
    correctIndex: 1
  },
  {
    id: "abba_2",
    round: "ABBA",
    type: "audio-mcq",
    question: "Who is singing lead on this ABBA song?",
    media: "audio/q2_abba_fernando_snip.mp3",
    options: ["Agnetha", "Frida", "Both", "Neither"],
    correctIndex: 1
  },
  {
    id: "abba_3",
    round: "ABBA",
    type: "audio-mcq",
    question: "Who is singing lead on this ABBA song?",
    media: "audio/q2_abba_money_money_money_snip.mp3",
    options: ["Agnetha", "Frida", "Both", "Neither"],
    correctIndex: 0
  },
  {
    id: "abba_4",
    round: "ABBA",
    type: "audio-mcq",
    question: "Who is singing lead on this ABBA song?",
    media: "audio/q2_abba_the_winner_takes_it_all_snip.mp3",
    options: ["Agnetha", "Frida", "Both", "Neither"],
    correctIndex: 0
  },

  // Seekers
  {
    id: "seekers_1",
    round: "The Seekers",
    type: "audio-mcq",
    question: "Which of these was The Seekers' biggest worldwide hit?",
    media: null,
    options: ["Georgy Girl", "I'll Never Find Another You", "The Carnival Is Over", "A World of Our Own"],
    correctIndex: 0
  },

  // Drifters
  {
    id: "drifters_1",
    round: "Classic Soul",
    type: "audio-mcq",
    question: "Which group recorded this song?",
    media: "audio/q4_drifters_under_the_boardwalk_snip.mp3",
    options: ["The Drifters", "Four Tops", "The Platters", "Smokey Robinson & The Miracles"],
    correctIndex: 0
  },

  // Elvis picture round
  {
    id: "elvis_1",
    round: "Elvis Movies",
    type: "image-mcq",
    question: "Which movie features the song 'Can't Help Falling in Love'?",
    media: null,
    options: [
      { label: "Blue Hawaii", image: "images/elvis_blue_hawaii.jpg" },
      { label: "Girls! Girls! Girls!", image: "images/elvis_girls_girls_girls.jpg" },
      { label: "Jailhouse Rock", image: "images/elvis_jailhouse_rock.jpg" },
      { label: "G.I. Blues", image: "images/elvis_extra_placeholder.jpg" }
    ],
    correctIndex: 0
  }
];

// State
let currentIndex = 0;
let score = 0;
let answers = [];

// Elements
const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultsScreen = document.getElementById("results-screen");

const startBtn = document.getElementById("start-quiz-btn");
const nextBtn = document.getElementById("next-question-btn");
const restartBtn = document.getElementById("restart-btn");

const questionText = document.getElementById("question-text");
const mediaContainer = document.getElementById("media-container");
const optionsContainer = document.getElementById("options-container");
const progressText = document.getElementById("progress-text");

const scoreText = document.getElementById("score-text");
const summaryText = document.getElementById("summary-text");
const answersList = document.getElementById("answers-list");

// Start quiz
startBtn.addEventListener("click", () => {
  welcomeScreen.classList.remove("active");
  quizScreen.classList.add("active");
  currentIndex = 0;
  score = 0;
  answers = [];
  renderQuestion();
});

// Render question
async function renderQuestion() {
  nextBtn.disabled = true;
  mediaContainer.innerHTML = "";
  optionsContainer.innerHTML = "";

  const q = quizQuestions[currentIndex];
  progressText.textContent = `Question ${currentIndex + 1} of ${quizQuestions.length} — ${q.round}`;
  questionText.textContent = q.question;

  // Audio
  if (q.type === "audio-mcq" && q.media) {
    const audio = document.createElement("audio");
    audio.controls = true;
    audio.src = await loadAudioBlob(q.media);
    mediaContainer.appendChild(audio);
  }

  // Options
  if (q.type === "audio-mcq") {
    q.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = opt;
      btn.onclick = () => handleOption(idx);
      optionsContainer.appendChild(btn);
    });
  }

  if (q.type === "image-mcq") {
    optionsContainer.classList.add("image-grid");
    q.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      const img = document.createElement("img");
      img.src = opt.image;
      img.className = "elvis-still";
      btn.appendChild(img);
      btn.append(opt.label);
      btn.onclick = () => handleOption(idx);
      optionsContainer.appendChild(btn);
    });
  }
}

// Handle answer
function handleOption(idx) {
  const q = quizQuestions[currentIndex];
  const buttons = [...optionsContainer.children];

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correctIndex) btn.classList.add("correct");
    if (i === idx && idx !== q.correctIndex) btn.classList.add("incorrect");
  });

  if (idx === q.correctIndex) score++;

  answers.push({
    question: q.question,
    round: q.round,
    selected: q.options[idx].label || q.options[idx],
    correct: q.options[q.correctIndex].label || q.options[q.correctIndex]
  });

  nextBtn.disabled = false;
}

// Next
nextBtn.onclick = () => {
  currentIndex++;
  if (currentIndex >= quizQuestions.length) showResults();
  else renderQuestion();
};

// Results
function showResults() {
  quizScreen.classList.remove("active");
  resultsScreen.classList.add("active");

  scoreText.textContent = `You scored ${score} out of ${quizQuestions.length}!`;
  summaryText.textContent = "Thanks for playing the Capital Community Radio 101.7FM Music Quiz.";

  answersList.innerHTML = "";
  answers.forEach((a, i) => {
    const li = document.createElement("li");
    li.textContent = `Q${i + 1} (${a.round}): ${a.question} — Correct: ${a.correct} | You chose: ${a.selected}`;
    answersList.appendChild(li);
  });
}

// Restart
restartBtn.onclick = () => {
  resultsScreen.classList.remove("active");
  welcomeScreen.classList.add("active");
};
