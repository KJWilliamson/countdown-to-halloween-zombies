const daysAll = document.getElementById("days");
const hoursAll = document.getElementById("hours");
const minutesAll = document.getElementById("minutes");
const secondsAll = document.getElementById("seconds");

// Halloween is October 31. Start at Oct 31, 2027 and roll forward a year
// whenever that date has passed, so the countdown never goes negative.
function getHalloweenTarget(now) {
  let target = new Date(2027, 9, 31, 0, 0, 0); // month 9 = October
  while (target <= now) {
    target = new Date(target.getFullYear() + 1, 9, 31, 0, 0, 0);
  }
  return target;
}

let halloween = getHalloweenTarget(new Date());

function countdown() {
  const now = new Date();
  if (halloween <= now) {
    halloween = getHalloweenTarget(now);
  }

  const everySecond = (halloween - now) / 1000;

  const days = Math.floor(everySecond / 3600 / 24);
  const hours = Math.floor(everySecond / 3600) % 24;
  const minutes = Math.floor(everySecond / 60) % 60;
  const seconds = Math.floor(everySecond) % 60;

  daysAll.innerHTML = formatTime(days);
  hoursAll.innerHTML = formatTime(hours);
  minutesAll.innerHTML = formatTime(minutes);
  secondsAll.innerHTML = formatTime(seconds);
}

function formatTime(time) {
  return time < 10 ? `0${time}` : time;
}

countdown();

setInterval(countdown, 1000);

// Exported for node-based verification only; harmless in the browser.
if (typeof module !== "undefined") {
  module.exports = { getHalloweenTarget, formatTime };
}
