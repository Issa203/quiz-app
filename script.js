const questions = [
  { q: "What does HTML stand for?", a: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlink Text Management Language", "Home Tool Markup Language"], correct: 0 },
  { q: "Which language is used to style web pages?", a: ["HTML", "CSS", "Python", "SQL"], correct: 1 },
  { q: "Which keyword creates a constant in JavaScript?", a: ["var", "let", "const", "fixed"], correct: 2 }
];

const title = document.getElementById("question");
const number = document.querySelector(".question-number");
const buttons = document.querySelectorAll(".answer");
const scoreText = document.getElementById("score");
const next = document.getElementById("next");

let current = 0;
let score = 0;
let selected = null;

function showQuestion() {
  selected = null;
  title.textContent = questions[current].q;
  number.textContent = "Question " + (current + 1);

  buttons.forEach(function (button, i) {
    button.textContent = questions[current].a[i];
    button.classList.remove("selected");
  });
}

buttons.forEach(function (button, i) {
  button.onclick = function () {
    buttons.forEach(function (btn) {
      btn.classList.remove("selected");
    });
    button.classList.add("selected");
    selected = i;
  };
});

next.onclick = function () {
  if (selected === null) return alert("Please select an answer!");

  if (selected === questions[current].correct) score++;
  scoreText.textContent = "Score: " + score;
  current++;

  if (current < questions.length) {
    showQuestion();
  } else {
    title.textContent = "Final score: " + score + " / " + questions.length;
    number.textContent = "Result";
    document.getElementById("answers").style.display = "none";
    next.style.display = "none";
  }
};

showQuestion();