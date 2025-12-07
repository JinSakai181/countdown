let days = 8;
let hours = 23;
let minutes = 55;
let seconds = 41;

const d = document.getElementById("days");
const h = document.getElementById("hours");
const m = document.getElementById("minutes");
const s = document.getElementById("seconds");

setInterval(function () {
  if (days === 0 && hours === 0 && minutes === 0 && seconds === 0) return;

  seconds--;

  if (seconds < 0) {
    seconds = 59;
    minutes--;
  }

  if (minutes < 0) {
    minutes = 59;
    hours--;
  }

  if (hours < 0) {
    hours = 23;
    days--;
  }

  if (days < 10) {
    d.textContent = "0" + days;
  } else {
    d.textContent = days;
  }

  if (hours < 10) {
    h.textContent = "0" + hours;
  } else {
    h.textContent = hours;
  }

  if (minutes < 10) {
    m.textContent = "0" + minutes;
  } else {
    m.textContent = minutes;
  }

  if (seconds < 10) {
    s.textContent = "0" + seconds;
  } else {
    s.textContent = seconds;
  }
}, 1000);
