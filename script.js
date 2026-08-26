let timer;
let timeLeft;
let isWork = true;

function startTimer() {
  const workTime = parseInt(document.getElementById("workTime").value) * 60;
  const breakTime = parseInt(document.getElementById("breakTime").value) * 60;

  if (!timeLeft) timeLeft = isWork ? workTime : breakTime;

  timer = setInterval(() => {
    timeLeft--;
    updateDisplay();

    if (timeLeft <= 0) {
      clearInterval(timer);
      isWork = !isWork;
      timeLeft = isWork ? workTime : breakTime;
      alert(isWork ? "Work session started!" : "Break time!");
      startTimer();
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timer);
}

function resetTimer() {
  clearInterval(timer);
  timeLeft = null;
  isWork = true;
  updateDisplay();
}

function updateDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  document.getElementById("timer").innerText =
    `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const task = taskInput.value.trim();
  if (!task) return;

  const li = document.createElement("li");
  li.innerHTML = `${task} <button onclick="this.parentElement.remove()">Delete</button>`;
  document.getElementById("taskList").appendChild(li);

  taskInput.value = "";
}