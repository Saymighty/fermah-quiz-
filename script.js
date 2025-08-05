const questions = [
  {
    question: "What does Fermah help developers with?",
    answers: ["ZK proof generation", "Sending emails", "Building games", "Making videos"],
    correct: 0
  },
  {
    question: "Fermah makes ZK proofs...",
    answers: ["Fun", "Hard", "Plug-and-play", "Invisible"],
    correct: 2
  },
  {
    question: "Which phrase describes Fermah's approach?",
    answers: ["Zero-knowledge at the speed of thought", "Privacy for the few", "Proofs with pain", "Noise over silence"],
    correct: 0
  },
  {
    question: "Fermah removes the need to...",
    answers: ["Understand zero-knowledge", "Code", "Build provers from scratch", "Use the internet"],
    correct: 2
  },
  {
    question: "Fermah is best for...",
    answers: ["Blockchain developers", "TikTokers", "Gamers", "Musicians"],
    correct: 0
  },
  {
    question: "One key feature of Fermah is...",
    answers: ["Proving delegation", "NFT minting", "Video streaming", "Music playback"],
    correct: 0
  },
  {
    question: "Fermah enables privacy by...",
    answers: ["Making it default", "Turning it off", "Logging data", "Ignoring proofs"],
    correct: 0
  },
  {
    question: "Developers interact with Fermah using...",
    answers: ["APIs", "Birds", "Drums", "USB drives"],
    correct: 0
  },
  {
    question: "Fermah supports which kind of ZK stack?",
    answers: ["Custom", "Generic", "All major ones", "Only one"],
    correct: 2
  },
  {
    question: "Fermah’s motto could be...",
    answers: ["Just Fermah It", "Don’t Prove It", "Silence is noise", "Show your data"],
    correct: 0
  }
];

let current = 0;
let score = 0;

const questionEl = document.getElementById('question');
const answersEl = document.getElementById('answers');
const nextBtn = document.getElementById('next-btn');
const resultEl = document.getElementById('result');
const downloadBtn = document.getElementById('download-btn');

function loadQuestion() {
  const q = questions[current];
  questionEl.textContent = q.question;
  answersEl.innerHTML = "";

  q.answers.forEach((text, index) => {
    const btn = document.createElement('button');
    btn.textContent = text;
    btn.classList.add('answer-btn');
    btn.addEventListener('click', () => selectAnswer(index));
    answersEl.appendChild(btn);
  });

  nextBtn.style.display = "none";
}

function selectAnswer(index) {
  const correct = questions[current].correct;
  if (index === correct) score++;

  Array.from(document.getElementsByClassName('answer-btn')).forEach(btn => {
    btn.disabled = true;
  });

  nextBtn.style.display = "inline-block";
}

nextBtn.addEventListener('click', () => {
  current++;
  if (current < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById('question-box').style.display = "none";
  nextBtn.style.display = "none";

  resultEl.style.display = "block";
  resultEl.innerHTML = `<h2>Your Score: ${score} / ${questions.length}</h2>`;
  downloadBtn.style.display = "inline-block";
}

downloadBtn.addEventListener('click', () => {
  const content = `You scored ${score} out of ${questions.length} on the Fermah Knowledge Quiz.`;
  const blob = new Blob([content], { type: "text/plain" });
  const link = document.createElement('a');
  link.download = 'fermah-quiz-result.txt';
  link.href = URL.createObjectURL(blob);
  link.click();
});

loadQuestion();
