const quizData = [
    {
        question: "What is the output of: typeof null",
        options: ["null", "object", "undefined", "number"],
        correct: 1,
        difficulty: "Medium"
    },
    {
        question: "Which method is used to add elements to the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        correct: 0,
        difficulty: "Easy"
    },
    {
        question: "What does '===' check for?",
        options: ["Value only", "Type only", "Both value and type", "Neither"],
        correct: 2,
        difficulty: "Easy"
    },
    {
        question: "What is a closure in JavaScript?",
        options: [
            "A function with no parameters",
            "A function that returns another function",
            "A function that has access to variables in its outer scope",
            "A function that closes the browser"
        ],
        correct: 2,
        difficulty: "Hard"
    },
    {
        question: "Which of these is NOT a JavaScript data type?",
        options: ["String", "Boolean", "Float", "Symbol"],
        correct: 2,
        difficulty: "Medium"
    },
    {
        question: "What is the purpose of 'use strict'?",
        options: [
            "Makes code run faster",
            "Enforces stricter parsing and error handling",
            "Compresses code",
            "Enables ES6 features"
        ],
        correct: 1,
        difficulty: "Medium"
    },
    {
        question: "What does the 'this' keyword refer to?",
        options: [
            "The current function",
            "The global object",
            "The object the function is called on",
            "The parent function"
        ],
        correct: 2,
        difficulty: "Hard"
    },
    {
        question: "How do you create a promise in JavaScript?",
        options: [
            "new Promise()",
            "Promise.create()",
            "createPromise()",
            "Promise.new()"
        ],
        correct: 0,
        difficulty: "Medium"
    },
    {
        question: "What is the difference between let and var?",
        options: [
            "No difference",
            "let is block-scoped, var is function-scoped",
            "var is block-scoped, let is function-scoped",
            "let cannot be reassigned"
        ],
        correct: 1,
        difficulty: "Easy"
    },
    {
        question: "What does JSON.parse() do?",
        options: [
            "Converts JavaScript to JSON",
            "Converts JSON to JavaScript object",
            "Validates JSON",
            "Formats JSON"
        ],
        correct: 1,
        difficulty: "Easy"
    }
];

let currentQuestion = 0;
let score = 0;
let correct = 0;
let wrong = 0;
let skipped = 0;
let timer;
let timeLeft = 600;
let lifelinesUsed = { fiftyFifty: false, hint: false };

const welcomeScreen = document.getElementById('welcome-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const skipBtn = document.getElementById('skip-btn');
const retakeBtn = document.getElementById('retake-btn');

startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
skipBtn.addEventListener('click', skipQuestion);
retakeBtn.addEventListener('click', resetQuiz);

document.getElementById('fifty-fifty').addEventListener('click', useFiftyFifty);
document.getElementById('hint').addEventListener('click', useHint);

function startQuiz() {
    welcomeScreen.classList.remove('active');
    quizScreen.classList.add('active');
    loadQuestion();
    startTimer();
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        document.getElementById('time').textContent = 
            `${minutes}:${seconds.toString().padStart(2, '0')}`;
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            showResults();
        }
    }, 1000);
}

function loadQuestion() {
    const question = quizData[currentQuestion];
    
    document.getElementById('current-question').textContent = currentQuestion + 1;
    document.getElementById('total-questions').textContent = quizData.length;
    document.getElementById('question-text').textContent = question.question;
    document.getElementById('difficulty').textContent = question.difficulty;
    
    const progress = ((currentQuestion + 1) / quizData.length) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.innerHTML = `
            <div class="option-letter">${String.fromCharCode(65 + index)}</div>
            <span>${option}</span>
        `;
        optionDiv.addEventListener('click', () => selectOption(index, optionDiv));
        optionsContainer.appendChild(optionDiv);
    });
    
    nextBtn.disabled = true;
}

function selectOption(index, optionElement) {
    const options = document.querySelectorAll('.option');
    options.forEach(opt => opt.classList.remove('selected'));
    optionElement.classList.add('selected');
    
    const question = quizData[currentQuestion];
    const isCorrect = index === question.correct;
    
    setTimeout(() => {
        if (isCorrect) {
            optionElement.classList.add('correct');
            score += 10;
            correct++;
        } else {
            optionElement.classList.add('wrong');
            options[question.correct].classList.add('correct');
            wrong++;
        }
        
        document.getElementById('score').textContent = score;
        options.forEach(opt => opt.style.pointerEvents = 'none');
        nextBtn.disabled = false;
    }, 300);
}

function nextQuestion() {
    currentQuestion++;
    
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        clearInterval(timer);
        showResults();
    }
}

function skipQuestion() {
    skipped++;
    nextQuestion();
}

function useFiftyFifty() {
    if (lifelinesUsed.fiftyFifty) return;
    
    const question = quizData[currentQuestion];
    const options = document.querySelectorAll('.option');
    const correctIndex = question.correct;
    
    let removed = 0;
    options.forEach((option, index) => {
        if (index !== correctIndex && removed < 2) {
            option.style.opacity = '0.3';
            option.style.pointerEvents = 'none';
            removed++;
        }
    });
    
    lifelinesUsed.fiftyFifty = true;
    document.getElementById('fifty-fifty').disabled = true;
}

function useHint() {
    if (lifelinesUsed.hint) return;
    
    const hints = [
        "Think about JavaScript's quirky type system",
        "This is a fundamental array method",
        "The triple equals is your friend",
        "Remember lexical scoping",
        "JavaScript has 7 primitive types",
        "It helps catch common coding mistakes",
        "Context matters in JavaScript",
        "Async programming fundamental",
        "ES6 introduced better variable declarations",
        "Think about data transformation"
    ];
    
    alert(`💡 Hint: ${hints[currentQuestion]}`);
    lifelinesUsed.hint = true;
    document.getElementById('hint').disabled = true;
}

function showResults() {
    quizScreen.classList.remove('active');
    resultsScreen.classList.add('active');
    
    const percentage = Math.round((correct / quizData.length) * 100);
    const circumference = 2 * Math.PI * 90;
    const offset = circumference - (percentage / 100) * circumference;
    
    document.getElementById('score-progress').style.strokeDashoffset = offset;
    document.getElementById('score-percentage').textContent = percentage + '%';
    document.getElementById('correct-answers').textContent = correct;
    document.getElementById('wrong-answers').textContent = wrong;
    document.getElementById('skipped-answers').textContent = skipped;
    
    if (percentage >= 80) {
        document.getElementById('results-icon').textContent = '🎉';
        document.getElementById('results-title').textContent = 'Excellent!';
        document.getElementById('results-subtitle').textContent = 'You aced this quiz!';
    } else if (percentage >= 60) {
        document.getElementById('results-icon').textContent = '👍';
        document.getElementById('results-title').textContent = 'Good Job!';
        document.getElementById('results-subtitle').textContent = 'You passed the quiz!';
    } else {
        document.getElementById('results-icon').textContent = '📚';
        document.getElementById('results-title').textContent = 'Keep Learning!';
        document.getElementById('results-subtitle').textContent = 'Practice makes perfect!';
    }
}

function resetQuiz() {
    currentQuestion = 0;
    score = 0;
    correct = 0;
    wrong = 0;
    skipped = 0;
    timeLeft = 600;
    lifelinesUsed = { fiftyFifty: false, hint: false };
    
    document.getElementById('fifty-fifty').disabled = false;
    document.getElementById('hint').disabled = false;
    document.getElementById('score').textContent = '0';
    
    resultsScreen.classList.remove('active');
    welcomeScreen.classList.add('active');
}
