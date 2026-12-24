const button = document.getElementById("btn");
const statusText = document.getElementById("status");
let clicks = 0;

button.addEventListener("click", () => {
  clicks += 1;
  statusText.textContent = `Button clicked ${clicks} ${clicks === 1 ? "time" : "times"}!`;
});
