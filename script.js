
let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const feedbackElement = document.getElementById("feedback");
const nextButton = document.getElementById("next-button");

function loadQuestion() {
    answered = false;

    const item = questions[currentQuestion];

    document.getElementById("question-number").textContent =
        `Асуулт ${currentQuestion + 1} / ${questions.length}`;

    document.getElementById("score").textContent =
        `Оноо: ${score}`;

    document.getElementById("progress-bar").style.width =
        `${currentQuestion / questions.length * 100}%`;

    questionElement.textContent = item.question;
    answersElement.innerHTML = "";
    feedbackElement.textContent = "";

    nextButton.disabled = true;

    item.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.className = "answer";
        button.textContent = answer;

        button.addEventListener("click", () => {
            selectAnswer(index, button);
        });

        answersElement.appendChild(button);
    });
}

function selectAnswer(index, selectedButton) {
    if (answered) return;

    answered = true;

    const item = questions[currentQuestion];

    const buttons = document.querySelectorAll(".answer");

    buttons.forEach((button, i) => {
        button.disabled = true;

        if (i === item.correct) {
            button.classList.add("correct");
        }
    });

    if (index === item.correct) {
        score++;
        feedbackElement.textContent =
            "ЗӨВ! " + item.explanation;
    } else {
        selectedButton.classList.add("wrong");

        feedbackElement.textContent =
            "БУРУУ. " + item.explanation;
    }

    document.getElementById("score").textContent =
        `Оноо: ${score}`;

    nextButton.disabled = false;
}

nextButton.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        finishQuiz();
    }
});

function finishQuiz() {
    document.getElementById("quiz-container").hidden = true;

    const result = document.getElementById("result");
    result.hidden = false;

    document.getElementById("progress-bar").style.width = "100%";

    document.getElementById("final-score").textContent =
        `${score} / ${questions.length}`;

    let message;

    const percentage = score / questions.length * 100;

    if (percentage === 100) {
        message = "Гайхалтай! Та бүх асуултад зөв хариуллаа!";
    } else if (percentage >= 70) {
        message = "Маш сайн! Та монгол малгайн талаар сайн мэдлэгтэй байна.";
    } else if (percentage >= 40) {
        message = "Сайн байна! Дахин суралцаад оролдоорой.";
    } else {
        message = "Дахин уншаад quiz-ээ дахин ажиллуулаарай!";
    }

    document.getElementById("result-message").textContent = message;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    document.getElementById("quiz-container").hidden = false;
    document.getElementById("result").hidden = true;

    loadQuestion();
}

loadQuestion();
