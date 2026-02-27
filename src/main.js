const btn1El = document.getElementById("btn1");
const startEl = document.getElementById("start");
const questionSectionEl = document.getElementById("question-section");
const questionStepEndEl = document.getElementById("question-step-end");
const questionTitleEl = document.getElementById("question-title");
const questionScoreEl = document.getElementById("question-score");
const questionStepEl = document.getElementById("question-step");
const questionAnswersEl = document.getElementById("question-answers");
const resultSectionEl = document.getElementById("result-section");
const resultScoreEl = document.getElementById("result-score");
const resultScoreEndEl = document.getElementById("result-score-end");
const restartEl = document.getElementById("restart");
const progressBarEl = document.getElementById("progress-bar");

let currentQuestion = 1;
let score = 0;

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

  // علامت سوال میزاریم چون ممکنه به هر دلیلی مثلا توی استپ اخر وقتی میزنیم بعدی بره دنبال سوال ششم بگرده که وجود نداره و چون آندیفایند میده پروژه کرش میکنه
  questionTitleEl.innerHTML = question?.question;
  questionStepEl.innerHTML = currentQuestion;
  questionStepEndEl.innerHTML = [quizQuestions.length];

  resultScoreEndEl.innerHTML = [quizQuestions.length];

  questionScoreEl.innerHTML = score;
  resultScoreEl.innerHTML = score;

  // علامت سوال میزاریم چون ممکنه به هر دلیلی مثلا توی استپ اخر وقتی میزنیم بعدی بره دنبال سوال ششم بگرده که وجود نداره و چون آندیفایند میده پروژه کرش میکنه
  question?.answers.forEach((item) => {
    const answer = document.createElement("li");
    answer.classList =
      "bg-[#f8f0e5] font-medium text-[17px] p-4 pr-116.75 h-14.25 text-[#333] border-2 border-[#eadbc8] rounded-[10px] cursor-pointer transition-all duration-300 hover:bg-[#eadbc8] hover:border-[#dac0ae]";
    answer.innerHTML = item.text;
    questionAnswersEl.appendChild(answer);

    answer.addEventListener("click", () => {
      if (currentQuestion === 5) {
        questionSectionEl.classList.add("!hidden");
        resultSectionEl.classList.add("!flex");
      }

      // اینجا چک میکنیم اگه کاربر روی جواب درست کلیک کرد مقدار امتیاز روی یه دونه زیاد میکنیم. از این متغییر توی چندجا برای نمایش استفاده میکنیم
      if (item.correct === true) {
        score++;
      }

      //چون پنج تا سواله پس توی هر استپ عرض این سکشن رو در ۲۵ درصد ضرب میکنیم. به صورت پیش فرض بهش عرض صفر دادیم توی اچ تی ام ال
      progressBarEl.style.width = `${currentQuestion * 25}%`;

      currentQuestion++;

      //اگه نریم آیتم های قبلی رو پاک نکنیم با کلی آیتم تکراری مواجه میشیم.و الان میگیم خواستی برای سوال بعدی آیتم های سوال قبلی رو پاک کن.
      questionAnswersEl.innerHTML = "";

      // توی این قسمت مجدد خود این فانکشن رو میریم صدا میزنیم که مجدد از لاین اول فانکشن اجرا بشه و اینطوری چون متغیر رو آپدیت کردیم قسمت قبل میره سوال بعدی
      creatQuestion();
    });
  });
}

btn1El.addEventListener("click", () => {
  startEl.classList.add("!hidden");
  questionSectionEl.classList.add("!flex");

  //توی استپ اول بعد از اینکه خود سکشن اول رو هیدن کردیم سکشن دوم رو نمایش میدیم و در ادامه این تابع رو صدا می زنیم .پس سه تا کار انجا میدیم
  creatQuestion();
});

restartEl.addEventListener("click", () => {
  window.navigation.reload();
});
