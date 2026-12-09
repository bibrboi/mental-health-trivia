const intro = document.getElementById('intro');
const questionScreen = document.getElementById('question-screen');
const questionNumber = document.getElementById('question-number');
const questionText = document.getElementById('question-text');
const options = document.getElementById('options-container');
const mascot = document.getElementById('mascot');
const feedback = document.getElementById('feedback');
const feedbackText = document.getElementById('feedback-text');
const nextButton = document.getElementById('next-btn');
const results = document.getElementById('score-container');
const resultsHeading = document.getElementById('results-heading');
const scoreValue = document.getElementById('score');
const totalValue = document.getElementById('total');
const scoreMessage = document.getElementById('score-message');

let questionIndex = 0;
let score = 0;

document.getElementById('start-btn').addEventListener('click', startQuiz);
document.getElementById('restart-btn').addEventListener('click', startQuiz);
nextButton.addEventListener('click', advanceQuiz);

function startQuiz() {
    questionIndex = 0;
    score = 0;
    intro.hidden = true;
    results.hidden = true;
    questionScreen.hidden = false;
    showQuestion();
}

function showQuestion() {
    const question = questions[questionIndex];

    feedback.hidden = true;
    nextButton.textContent = questionIndex === questions.length - 1
        ? 'Lihat Skor'
        : 'Soalan Seterusnya';
    mascot.dataset.mood = 'thinking';
    questionNumber.textContent = `Soalan ${questionIndex + 1}/${questions.length}`;
    questionText.textContent = question.question;

    const buttons = question.options.map((option, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'btn option-btn';
        button.textContent = option;
        button.addEventListener('click', () => submitAnswer(index));
        return button;
    });
    options.replaceChildren(...buttons);
    questionText.focus();
}

function submitAnswer(selectedIndex) {
    const { correctIndex, explanation, options: answers } = questions[questionIndex];
    const isCorrect = selectedIndex === correctIndex;

    for (const button of options.children) {
        button.disabled = true;
    }
    options.children[correctIndex].classList.add('correct');

    if (isCorrect) {
        score += 1;
        feedbackText.textContent = `Betul! ${explanation}`;
    } else {
        options.children[selectedIndex].classList.add('incorrect');
        feedbackText.textContent = `Tidak tepat. Jawapan yang betul: ${answers[correctIndex]}. ${explanation}`;
    }

    mascot.dataset.mood = isCorrect ? 'correct' : 'incorrect';
    feedback.hidden = false;
    feedbackText.focus();
}

function advanceQuiz() {
    questionIndex += 1;

    if (questionIndex < questions.length) {
        showQuestion();
        return;
    }

    questionScreen.hidden = true;
    results.hidden = false;
    mascot.dataset.mood = score === questions.length ? 'celebrating' : 'neutral';
    scoreValue.textContent = score;
    totalValue.textContent = questions.length;
    scoreMessage.textContent = getScoreMessage(score, questions.length);
    resultsHeading.focus();
}

function getScoreMessage(score, total) {
    if (score === total) {
        return 'Cemerlang! Ilmu tentang kesihatan mental anda sangat baik!';
    }
    if (score / total >= 0.7) {
        return 'Bagus! Pengetahuan anda tentang kesihatan mental cukup baik.';
    }
    if (score / total >= 0.4) {
        return 'Baik! Anda mempunyai asas pengetahuan tentang kesihatan mental.';
    }
    return 'Terima kasih kerana bermain! Ini peluang untuk belajar lebih tentang kesihatan mental.';
}
