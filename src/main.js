const btn1El = document.getElementById("btn1");
const startEl = document.getElementById("start");
const questionSectionEl = document.getElementById("question-section");
const questionStepEndEl = document.getElementById("question-step-end");
const questionTitleEl = document.getElementById("question-title");
const questionScoreEl = document.getElementById("question-score");
const questionStepEl = document.getElementById("question-step");
const questionAnswersEl = document.getElementById("question-answers");

let currentQuestion = 1;

const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];

function creatQuestion() {
  const question = quizQuestions[currentQuestion - 1];
  questionTitleEl.innerHTML = question.question;
  questionStepEl.innerHTML = currentQuestion;
  questionStepEndEl.innerHTML = [quizQuestions.length];

  question.answers.forEach((item) => {
    const answer = document.createElement("li");
    answer.classList =
      "bg-[#f8f0e5] font-medium text-[17px] p-4 pr-116.75 h-14.25 text-[#333] border-2 border-[#eadbc8] rounded-[10px] cursor-pointer transition-all duration-300 hover:bg-[#eadbc8] hover:border-[#dac0ae]";
    answer.innerHTML = item.text;
    questionAnswersEl.appendChild(answer);
    
  });
}
creatQuestion();

btn1El.addEventListener("click", () => {
  startEl.classList.add("!hidden");
  questionSectionEl.classList.add("!flex");
});
