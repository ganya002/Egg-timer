const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const resetBtn = document.getElementById('reset-btn');
const minutesInput = document.getElementById('minutes-input');
const secondsInput = document.getElementById('seconds-input');
const setBtn = document.getElementById('set-btn');

let countdownInterval;
let totalSeconds = 300;
let initialSeconds = 300;

function updateTimerDisplay() {
    const minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;
    seconds = seconds < 10 ? '0' + seconds : seconds;
    timerDisplay.textContent = `${minutes}:${seconds}`;
}

function setTimer() {
    stopTimer();

    const minutes = parseInt(minutesInput.value) || 0;
    const seconds = parseInt(secondsInput.value) || 0;

    initialSeconds = (minutes * 60) + seconds;
    totalSeconds = initialSeconds;

    if (totalSeconds <= 0) {
        totalSeconds = 0;
    }

    updateTimerDisplay();
}

function startTimer() {
    if (countdownInterval || totalSeconds <= 0) return;

    countdownInterval = setInterval(() => {
        if (totalSeconds > 0) {
            totalSeconds--;
            updateTimerDisplay();
        } else {
            clearInterval(countdownInterval);
            countdownInterval = null;
            alert("Eggene er ferdige!");
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(countdownInterval);
    countdownInterval = null;
}

function resetTimer() {
    clearInterval(countdownInterval);
    countdownInterval = null;
    totalSeconds = initialSeconds;
    totalSeconds = 300;
    updateTimerDisplay();
}

startBtn.addEventListener('click', startTimer);
stopBtn.addEventListener('click', stopTimer);
resetBtn.addEventListener('click', resetTimer);
setBtn.addEventListener('click', setTimer);

updateTimerDisplay();
setTimer();