const questions = [
  {
    question: "You enjoy being the center of attention.",
    answers: [
      { text: "Strongly Agree", type: "Extrovert" },
      { text: "Agree", type: "Extrovert" },
      { text: "Neutral", type: "Balanced" },
      { text: "Disagree", type: "Introvert" }
    ]
  },
  {
    question: "You prefer planning over spontaneity.",
    answers: [
      { text: "Strongly Agree", type: "Analytical" },
      { text: "Agree", type: "Analytical" },
      { text: "Neutral", type: "Balanced" },
      { text: "Disagree", type: "Creative" }
    ]
  },
  {
    question: "You recharge by spending time alone.",
    answers: [
      { text: "Strongly Agree", type: "Introvert" },
      { text: "Agree", type: "Introvert" },
      { text: "Neutral", type: "Balanced" },
      { text: "Disagree", type: "Extrovert" }
    ]
  },
  {
    question: "You enjoy solving complex problems.",
    answers: [
      { text: "Strongly Agree", type: "Analytical" },
      { text: "Agree", type: "Analytical" },
      { text: "Neutral", type: "Balanced" },
      { text: "Disagree", type: "Creative" }
    ]
  },
  {
    question: "You are highly driven by emotions and creativity.",
    answers: [
      { text: "Strongly Agree", type: "Creative" },
      { text: "Agree", type: "Creative" },
      { text: "Neutral", type: "Balanced" },
      { text: "Disagree", type: "Analytical" }
    ]
  }
];

const personalityDescriptions = {
  Extrovert:
    "You are energetic, social, and enjoy connecting with people. You thrive in dynamic environments.",
  
  Introvert:
    "You are thoughtful, calm, and reflective. You value meaningful conversations and personal space.",
  
  Analytical:
    "You are logical, detail-oriented, and strategic. You enjoy structure and solving problems.",
  
  Creative:
    "You are imaginative, expressive, and innovative. You enjoy exploring ideas and thinking differently.",
  
  Balanced:
    "You have a balanced personality with traits from different personality styles."
};

let currentQuestion = 0;
let selectedAnswer = null;
let scores = {
  Extrovert: 0,
  Introvert: 0,
  Analytical: 0,
  Creative: 0,
  Balanced: 0
};

const questionText = document.getElementById("questionText");
const answersContainer = document.getElementById("answersContainer");
const nextBtn = document.getElementById("nextBtn");
const questionCount = document.getElementById("questionCount");
const progressBar = document.getElementById("progressBar");

const questionContainer = document.getElementById("questionContainer");
const resultContainer = document.getElementById("resultContainer");

const personalityType = document.getElementById("personalityType");
const personalityDescription = document.getElementById("personalityDescription");

const restartBtn = document.getElementById("restartBtn");

function loadQuestion() {
  selectedAnswer = null;
  nextBtn.disabled = true;

  const current = questions[currentQuestion];

  questionCount.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  questionText.textContent = current.question;

  progressBar.style.width =
    `${((currentQuestion) / questions.length) * 100}%`;

  answersContainer.innerHTML = "";

  current.answers.forEach(answer => {
    const button = document.createElement("button");
    button.classList.add("answer-btn");
    button.textContent = answer.text;

    button.addEventListener("click", () => {
      document.querySelectorAll(".answer-btn")
        .forEach(btn => btn.classList.remove("selected"));

      button.classList.add("selected");

      selectedAnswer = answer.type;
      nextBtn.disabled = false;
    });

    answersContainer.appendChild(button);
  });
}

nextBtn.addEventListener("click", () => {
  if (!selectedAnswer) return;

  scores[selectedAnswer]++;

  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
});

function showResults() {
  progressBar.style.width = "100%";

  questionContainer.classList.add("hidden");
  resultContainer.classList.remove("hidden");

  let dominantPersonality = Object.keys(scores).reduce((a, b) =>
    scores[a] > scores[b] ? a : b
  );

  personalityType.textContent = dominantPersonality;
  personalityDescription.textContent =
    personalityDescriptions[dominantPersonality];
}

restartBtn.addEventListener("click", () => {
  currentQuestion = 0;

  scores = {
    Extrovert: 0,
    Introvert: 0,
    Analytical: 0,
    Creative: 0,
    Balanced: 0
  };

  resultContainer.classList.add("hidden");
  questionContainer.classList.remove("hidden");

  loadQuestion();
});

loadQuestion();