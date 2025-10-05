let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let isRunning = false;
let lapCounter = 1;

// assigning html elements using their id
const display = document.getElementById('display');
const startBtn = document.getElementById('start');
const stopBtn = document.getElementById('stop');
const lapBtn = document.getElementById('lap');
const resetBtn = document.getElementById('reset');
const lapList = document.getElementById('laps');

// formatting the display into actual hours, minutes, seconds and milliseconds
function updateDisplay() {
    const hours = Math.floor(elapsedTime / (1000 * 60 * 60));
    const minutes = Math.floor((elapsedTime % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((elapsedTime % (1000 * 60)) / 1000);
    const milliseconds = Math.floor((elapsedTime % 1000) / 10);

    display.textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}:${milliseconds.toString().padStart(2, '0')}`;
}

// function to start the timer
function startTimer() {
    if (!isRunning) {
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(() => {
            elapsedTime = Date.now() - startTime;
            updateDisplay();
        }, 10);
        isRunning = true;
        startBtn.disabled = true;
        stopBtn.disabled = false;
        lapBtn.disabled = false;
    }
}

// function to stop the timer
function stopTimer() {
    if (isRunning) {
        clearInterval(timerInterval);
        isRunning = false;
        startBtn.disabled = false;
        stopBtn.disabled = true;
    }
}

// function to record laps and create list
function recordLap() {
    if (isRunning) {
        const lapTime = document.createElement('li');
        lapTime.textContent = `${lapCounter++}. ${display.textContent}`;
        lapList.appendChild(lapTime);
    }
}

// function to reset timer
function resetTimer() {
    clearInterval(timerInterval);
    elapsedTime = 0;
    isRunning = false;
    lapCounter = 1;
    updateDisplay();
    lapList.innerHTML = '';
    startBtn.disabled = false;
    stopBtn.disabled = true;
    lapBtn.disabled = true;
}

// tieing the functionalities to button clicks
startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
lapBtn.addEventListener('click', recordLap);
resetBtn.addEventListener('click', resetTimer);

// Initial state
stopBtn.disabled = true;
lapBtn.disabled = true;
updateDisplay();