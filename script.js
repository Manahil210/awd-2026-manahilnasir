// Simple button interaction on the Dreams section
const greetBtn = document.getElementById("greet-btn");
const greetOutput = document.getElementById("greet-output");

greetBtn.addEventListener("click", () => {
  greetOutput.textContent = "Thanks for stopping by — let's build something great! 👋";
});