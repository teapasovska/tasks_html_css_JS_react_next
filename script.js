const inputDur = document.getElementById("studyDuration");
const inputBreak = document.getElementById("breakDuration");
const btn = document.getElementById("startButton");
const progressBar = document.getElementById("progressBar");
let id;

function createSessionHistory() {
  let historyContainer = document.getElementById("sessionHistory");

  if (!historyContainer) {
    historyContainer = document.createElement("div");
    historyContainer.id = "sessionHistory";
    historyContainer.innerHTML = "<h3>Session History</h3>";
    document.body.appendChild(historyContainer);
  }
}

const timer = () => {
  const inputDurVal = Number(inputDur.value);
  const inputBreakVal = Number(inputBreak.value);

  if (inputDurVal <= 0 || inputBreakVal <= 0) {
    alert("Please enter valid durations.");
    return;
  }

  localStorage.setItem("Duration", inputDurVal);
  localStorage.setItem("Break", inputBreakVal);

  inputDur.value = "";
  inputBreak.value = "";

  let totalTime = (inputDurVal + inputBreakVal) * 60;
  let timePassed = 0;

  function updateProgress() {
    timePassed++;
    let progress = (timePassed / totalTime) * 100;
    progressBar.style.width = progress + "%";

    if (timePassed === inputDurVal * 60) {
      alert("It's time to take a break!");
    }

    if (timePassed >= totalTime) {
      clearInterval(id);
      progressBar.style.width = "100%";
      alert("Session complete!");
      displaySessionHistory(inputDurVal, inputBreakVal);
    }
  }

  id = setInterval(updateProgress, 1000);
};

window.onload = function () {
  createSessionHistory();

  const inputDurVal = localStorage.getItem("Duration");
  const inputBreakVal = localStorage.getItem("Break");

  if (inputDurVal) {
    inputDur.value = inputDurVal;
  }
  if (inputBreakVal) {
    inputBreak.value = inputBreakVal;
  }
};

function displaySessionHistory(studyDuration, breakDuration) {
  let historyContainer = document.getElementById("sessionHistory");

  let sessionEntry = document.createElement("p");
  sessionEntry.textContent = `Date: ${new Date().toLocaleDateString()}, Time: ${new Date().toLocaleTimeString()}, Study: ${studyDuration} minutes, Break: ${breakDuration} minutes`;

  historyContainer.appendChild(sessionEntry);
}

btn.addEventListener("click", timer);
