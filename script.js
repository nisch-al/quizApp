document.addEventListener("DOMContentLoaded", () => {
  const quizContainer = document.getElementById("quiz-container");
  const startButton = document.getElementById("start-button");
  const question = document.getElementById("question");
  const options = document.getElementById("options");
  const nextButton = document.getElementById("next-button");
  const result = document.getElementById("result");
  const score = document.getElementById("score");
  const choiceList = document.getElementById("choice-list");
  const restartButton = document.getElementById("restart-button");
  const startContainer = document.getElementById("start-screen");
  const currentQuestion = document.getElementById("current-question");
  const questions = [
    {
      question: "What is the capital of France?",
      options: ["Berlin", "Madrid", "Paris", "Rome"],
      correct: 2,
    },
    {
      question: "Which planet is known as the Red Planet?",
      options: ["Venus", "Mars", "Jupiter", "Saturn"],
      correct: 1,
    },
    {
      question: "What is 2 + 2?",
      options: ["3", "4", "5", "6"],
      correct: 1,
    },
    {
      question: "Who painted the Mona Lisa?",
      options: [
        "Vincent van Gogh",
        "Pablo Picasso",
        "Leonardo da Vinci",
        "Michelangelo",
      ],
      correct: 2,
    },
    {
      question: "What is the largest mammal in the world?",
      options: ["African Elephant", "Blue Whale", "Giraffe", "Polar Bear"],
      correct: 1,
    },
    {
      question:
        "Which programming language is known as the 'language of the web'?",
      options: ["Python", "Java", "JavaScript", "C++"],
      correct: 2,
    },
    {
      question: "What is the chemical symbol for water?",
      options: ["H2O", "CO2", "NaCl", "O2"],
      correct: 0,
    },
    {
      question: "In which year did World War II end?",
      options: ["1944", "1945", "1946", "1947"],
      correct: 1,
    },
    {
      question: "What is the smallest country in the world?",
      options: ["Monaco", "San Marino", "Vatican City", "Liechtenstein"],
      correct: 2,
    },
    {
      question: "Which element has the chemical symbol 'Au'?",
      options: ["Silver", "Gold", "Aluminum", "Argon"],
      correct: 1,
    },
    {
      question: "How many continents are there?",
      options: ["5", "6", "7", "8"],
      correct: 2,
    },
    {
      question: "What is the fastest land animal?",
      options: ["Lion", "Cheetah", "Leopard", "Tiger"],
      correct: 1,
    },
    {
      question: "Which ocean is the largest?",
      options: [
        "Atlantic Ocean",
        "Indian Ocean",
        "Arctic Ocean",
        "Pacific Ocean",
      ],
      correct: 3,
    },
    {
      question: "What does 'HTML' stand for?",
      options: [
        "Hypertext Markup Language",
        "High Tech Modern Language",
        "Home Tool Markup Language",
        "Hyperlink and Text Markup Language",
      ],
      correct: 0,
    },
    {
      question: "Who wrote 'Romeo and Juliet'?",
      options: [
        "Charles Dickens",
        "William Shakespeare",
        "Jane Austen",
        "Mark Twain",
      ],
      correct: 1,
    },
  ];
  let currentQuestionIndex = 0;
  let scoreCount = 0;
  startButton.addEventListener("click", startQuiz);
  nextButton.addEventListener("click", () => {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
      showQuestion();
    } else {
      showScore();
    }
  });
  function showScore() {
    quizContainer.classList.add("hidden");
    result.classList.remove("hidden");
    score.textContent = `${scoreCount} out of ${questions.length}`;
  }
  function restartButtons() {
    currentQuestionIndex =0;
    scoreCount = 0;
    result.classList.add("hidden");
    startQuiz();
  }

  function startQuiz() {
    quizContainer.classList.remove("hidden");
    startContainer.classList.add("hidden");
    showQuestion();
  }
  function showQuestion() {
    nextButton.classList.add("hidden");
    currentQuestion.textContent = `${currentQuestionIndex + 1} of ${
      questions.length
    }`;
    question.textContent = questions[currentQuestionIndex].question;
    choiceList.innerHTML = "";
    questions[currentQuestionIndex].options.forEach((choice) => {
      const li = document.createElement("li");
      li.textContent = choice;
      li.addEventListener("click", () => showAnswer(choice));
      //we use this because when we dont use arrow function and pass the function in normal way ie showAnswer() , it will immediately call the function but we dont want this. we only want when the button is cliked the function get exexute so we write in this way. this way can only run when the button is clicked
      choiceList.appendChild(li);
    });
  }
  function showAnswer(choice) {
    const correctAnswerIndex = questions[currentQuestionIndex].correct;
    const correctAnswer =
      questions[currentQuestionIndex].options[correctAnswerIndex];

    if (choice === correctAnswer) {
      scoreCount++;
    }
    nextButton.classList.remove("hidden");
    restartButton.addEventListener("click", restartButtons);
  }
});
