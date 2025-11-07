let questions = [
  "What is your name?",
  "How old are you?",
  "What is your favorite color?",
  "Which country do you live in?",
  "Do you prefer cats or dogs?",
  "which city do you live",
  "what is your favourite food",
  "What is your religion",
];

let currentQuestion = 0;
let answers = [];

let questionText = document.getElementById("questionText");
let answerInput = document.getElementById("answerInput");
let nextBtn = document.getElementById("nextBtn");
let questionBox = document.getElementById("questionBox");
let resultsBox = document.getElementById("results");
let answersList = document.getElementById("answersList");
let progress = document.getElementById("progress")

function loadQuestion() {
  questionText.textContent = questions[currentQuestion];
  answerInput.value = "";
  progress.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
}

nextBtn.addEventListener("click", function() {
  let answer = answerInput.value.trim();
 
  if (!answer) {
    alert("Please enter an answer before continuing.");
    return;
  }

  answers.push(answer);
  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
 
    questionBox.classList.add("hidden");
    resultsBox.classList.remove("hidden");

   answersList.innerHTML = "";
  answers.forEach((ans, i) => {
  let li = document.createElement("li");
  li.textContent = "Q" + (i + 1) + ": " + ans;
  answersList.appendChild(li);
});

  }
});

loadQuestion();
