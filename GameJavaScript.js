const quiz = document.querySelector("#quiz");
const submitButton = document.querySelector("#submit-button");
const resetButton = document.querySelector("#reset-button");
const scoreOutput = document.querySelector("#score");

// Set the intended state when the page first loads.
submitButton.disabled = false;
resetButton.disabled = true;

quiz.addEventListener("submit", (event) => {
  event.preventDefault();

  let score = 0;
  const questions = [...quiz.querySelectorAll("fieldset[data-answer]")]
    .filter((question) => question.querySelector('input[type="radio"]'));

  questions.forEach((question) => {
    const correctAnswer = question.dataset.answer;
    const selected = question.querySelector("input:checked");

    question.querySelectorAll("label").forEach((label) => {
      label.classList.remove("correct", "incorrect");

      if (label.dataset.choice === correctAnswer) {
        label.classList.add("correct");
      }
    });

    if (selected?.value === correctAnswer) {
      score++;
    } else if (selected) {
      selected.closest("label").classList.add("incorrect");
    }

    question.querySelectorAll('input[type="radio"]').forEach((input) => {
      input.disabled = true;
    });
  });

  scoreOutput.textContent = `You got ${score} out of ${questions.length} correct.`;

  // These changes happen only after Submit is pressed.
  submitButton.disabled = true;
  resetButton.disabled = false;
});

quiz.addEventListener("reset", () => {
  // Wait for the browser to clear the radio selections first.
  setTimeout(() => {
    quiz.querySelectorAll('input[type="radio"]').forEach((input) => {
      input.disabled = false;
    });

    quiz.querySelectorAll("label").forEach((label) => {
      label.classList.remove("correct", "incorrect");
    });

    scoreOutput.textContent = "";
    submitButton.disabled = false;
    resetButton.disabled = true;
  }, 0);
});