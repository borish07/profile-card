const button = document.getElementById("connectBtn");

button.addEventListener("click", function () {
  button.textContent = "Nice to meet you!";
  button.style.backgroundColor = "#16a34a";
});

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");
});