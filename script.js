// create launch date (example: 9 days from now)
const launchDate = new Date();
launchDate.setDate(launchDate.getDate() + 9);

// select countdown elements
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

// update countdown values
function updateCountdown() {
    const now = new Date();
    const diff = launchDate - now; // difference in ms

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    // display values
    daysEl.textContent = format(days);
    hoursEl.textContent = format(hours);
    minutesEl.textContent = format(minutes);
    secondsEl.textContent = format(seconds);
}

// add leading zero
function format(time) {
    return time < 10 ? `0${time}` : time;
}

// run every second
setInterval(updateCountdown, 1000);
updateCountdown();