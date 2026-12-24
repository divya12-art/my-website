let count = 0;

const counterBtn = document.getElementById("counter-btn");
const resetBtn = document.getElementById("reset-btn");
const countDisplay = document.getElementById("count-display");

if (counterBtn && countDisplay) {
  counterBtn.addEventListener("click", () => {
    count += 1;
    countDisplay.textContent = `Button clicked ${count} ${count === 1 ? "time" : "times"}!`;
  });
}

if (resetBtn && countDisplay) {
  resetBtn.addEventListener("click", () => {
    count = 0;
    countDisplay.textContent = "Button clicked 0 times!";
  });
}
