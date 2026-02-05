
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');

const todoList = document.getElementById('todo-list');
const todoInput = document.getElementById('todo-input');
const addTodoBtn = document.getElementById('add-todo-btn');
const removeTodoBtn = document.getElementById('remove-todo-btn');

const quote = document.getElementById('quote');
const quoteAuthor = document.getElementById('quote-author');
const refreshQuoteBtn = document.getElementById('refresh-quote-btn');

let timer;
let timeLeft = 25 * 60;

const quotes = [
    {
        text: "The only way to do great work is to love what you do.",
        author: "Steve Jobs"
    },
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        text: "The future belongs to those who believe in the beauty of their dreams.",
        author: "Eleanor Roosevelt"
    },
    {
        text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
        author: "Winston Churchill"
    }
];

function toggleTheme() {
    body.classList.toggle('night-mode');
    body.classList.toggle('day-mode');
}

function updateTimer() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        updateTimer();
        if (timeLeft === 0) {
            clearInterval(timer);
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timer);
}

function resetTimer() {
    clearInterval(timer);
    timeLeft = 25 * 60;
    updateTimer();
}

function addTodo() {
    const task = todoInput.value;
    if (task) {
        const li = document.createElement('li');
        li.textContent = task;
        todoList.appendChild(li);
        todoInput.value = '';
    }
}

function resetTodos() {
    todoList.innerHTML = '';
}

function getRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    quote.textContent = `\"${quotes[randomIndex].text}\"`;
    quoteAuthor.textContent = `- ${quotes[randomIndex].author}`;
}

themeToggle.addEventListener('click', toggleTheme);
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);
addTodoBtn.addEventListener('click', addTodo);
removeTodoBtn.addEventListener('click', resetTodos);
refreshQuoteBtn.addEventListener('click', getRandomQuote);

todoList.addEventListener('click', (e) => {
    if (e.target.tagName === 'LI') {
        e.target.remove();
    }
});

// Set default theme to day-mode
body.classList.add('day-mode');

getRandomQuote();
updateTimer();
