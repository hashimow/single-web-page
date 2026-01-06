#!/usr/bin/env node
const readline = require("readline");

const questions = [
  {
    question: "What does CLI stand for?",
    choices: ["Command Line Interface", "Computer Language Input", "Code Level Integration"],
    answer: 0,
  },
  {
    question: "Which method is used to loop through an array?",
    choices: ["forEach()", "push()", "join()"],
    answer: 0,
  },
  {
    question: "Which keyword is used to define a constant in JavaScript?",
    choices: ["let", "var", "const"],
    answer: 2,
  },
];
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 30;
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const timer = setInterval(() => {
  timeLeft--;

  if (timeLeft === 0) {
    clearInterval(timer);
    console.log("\n⏰ Time is up!");
    endGame();
  }
}, 1000);
function startGame() {
  console.log("\n🎉 Welcome to the Trivia CLI Game!");
  console.log("You have 30 seconds to answer all questions.\n");
  askQuestion();
}
function askQuestion() {
  if (currentQuestionIndex >= questions.length) {
    endGame();
    return;
  }

  const currentQuestion = questions[currentQuestionIndex];

  console.log(`\nQuestion ${currentQuestionIndex + 1}: ${currentQuestion.question}`);

  currentQuestion.choices.forEach((choice, index) => {
    console.log(`${index + 1}. ${choice}`);
  });

  rl.question("Your answer (1, 2, or 3): ", handleAnswer);
}
function handleAnswer(input) {
  const answerIndex = Number(input) - 1;
  const correctAnswer = questions[currentQuestionIndex].answer;

  if (answerIndex === correctAnswer) {
    console.log("✅ Correct!");
    score++;
  } else {
    console.log("❌ Incorrect!");
  }


  currentQuestionIndex++;
  askQuestion();
}
function endGame() {
  clearInterval(timer);

  console.log("\n🏁 Game Over!");
  console.log(`Your Score: ${score} / ${questions.length}`);

  const results = questions.map((q) => q.choices[q.answer]);

  console.log("\n📋 Correct Answers:");
  results.forEach((answer, index) => {
    console.log(`${index + 1}. ${answer}`);
  });

  rl.close();
}
startGame();