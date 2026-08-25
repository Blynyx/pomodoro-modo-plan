(function () {
  "use strict";

  var params = new URLSearchParams(window.location.search);
  var debug = params.has("debug");

  var WORK_SECONDS = debug ? 10 : 25 * 60;
  var BREAK_SECONDS = debug ? 5 : 5 * 60;

  var timeLeft = WORK_SECONDS;
  var isRunning = false;
  var isWork = true;
  var intervalId = null;
  var cycles = 0;

  var display = document.getElementById("timer-display");
  var modeLabel = document.getElementById("mode-label");
  var btnStart = document.getElementById("btn-start");
  var btnReset = document.getElementById("btn-reset");
  var cyclesDisplay = document.getElementById("cycles-display");
  var timerEl = document.querySelector(".timer");

  function formatTime(seconds) {
    var m = Math.floor(seconds / 60);
    var s = seconds % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }

  function updateDisplay() {
    display.textContent = formatTime(timeLeft);
    updateProgress();
  }

  function updateProgress() {
    var total = isWork ? WORK_SECONDS : BREAK_SECONDS;
    var elapsed = total - timeLeft;
    var pct = (elapsed / total) * 100;
    var color = isWork ? "#c0392b" : "#27ae60";
    timerEl.style.background =
      "conic-gradient(" + color + " " + pct + "%, rgba(255,255,255,0.05) " + pct + "%)";
  }

  function setMode(work) {
    isWork = work;
    timeLeft = work ? WORK_SECONDS : BREAK_SECONDS;
    modeLabel.textContent = work ? "Trabajo" : "Descanso";
    modeLabel.classList.toggle("mode-label--break", !work);
    timerEl.classList.toggle("timer--break", !work);
    updateDisplay();
  }

  function playBeep() {
    try {
      var ctx = new (window.AudioContext || window.webkitAudioContext)();
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "sine";
      osc.frequency.value = 880;
      gain.gain.value = 0.3;
      osc.start(ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
      osc.stop(ctx.currentTime + 0.5);
    } catch (e) {}
  }

  function sendNotification(title, body) {
    if ("Notification" in window && Notification.permission === "granted") {
      try {
        new Notification(title, { body: body });
      } catch (e) {}
    }
  }

  function requestNotificationPermission() {
    if ("Notification" in window && Notification.permission === "default") {
      Notification.requestPermission();
    }
  }

  function onPhaseEnd() {
    playBeep();
    if (isWork) {
      cycles++;
      cyclesDisplay.textContent = cycles;
      sendNotification("Pomodoro completado", "Hora de descansar 5 minutos.");
      setMode(false);
    } else {
      sendNotification("Descanso terminado", "Hora de trabajar 25 minutos.");
      setMode(true);
    }
  }

  function tick() {
    if (timeLeft <= 0) {
      clearInterval(intervalId);
      intervalId = null;
      isRunning = false;
      btnStart.textContent = "Iniciar";
      btnStart.setAttribute("aria-label", "Iniciar temporizador");
      onPhaseEnd();
      return;
    }
    timeLeft--;
    updateDisplay();
  }

  function toggleStart() {
    requestNotificationPermission();
    if (isRunning) {
      clearInterval(intervalId);
      intervalId = null;
      isRunning = false;
      btnStart.textContent = "Iniciar";
      btnStart.setAttribute("aria-label", "Iniciar temporizador");
    } else {
      isRunning = true;
      btnStart.textContent = "Pausar";
      btnStart.setAttribute("aria-label", "Pausar temporizador");
      intervalId = setInterval(tick, 1000);
    }
  }

  function reset() {
    clearInterval(intervalId);
    intervalId = null;
    isRunning = false;
    setMode(true);
    btnStart.textContent = "Iniciar";
    btnStart.setAttribute("aria-label", "Iniciar temporizador");
  }

  btnStart.addEventListener("click", toggleStart);
  btnReset.addEventListener("click", reset);

  updateDisplay();
})();
