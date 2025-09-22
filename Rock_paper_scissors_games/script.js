// --- Intro Message ---
function introMessage() {
  const intro = document.getElementById("intro");
  intro.textContent =
    "Choose rock, paper, or scissors. You have 5 rounds to beat the computer!";
}

// --- Computer Choice ---
function computerChoice() {
  const options = ["rock", "paper", "scissors"];
  return options[Math.floor(Math.random() * 3)];
}

// --- Compare Choices ---
function compare(player, computer) {
  if (player === computer) return "tie";
  if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  ) {
    return "player";
  }
  return "computer";
}

// --- Score Board Update ---
function scoreBoard(result) {
  if (result === "player") playerScore++;
  else if (result === "computer") computerScore++;
  round++;
  document.getElementById("playerScore").textContent = playerScore;
  document.getElementById("computerScore").textContent = computerScore;
  document.getElementById("round").textContent = round;
}

// --- Final Results ---
function totalResult() {
  const finalResult = document.getElementById("finalResult");
  if (playerScore === computerScore) {
    finalResult.textContent = `Game over! It's a tie: ${playerScore} - ${computerScore}`;
  } else if (playerScore > computerScore) {
    finalResult.textContent = `Game over! You win: ${playerScore} - ${computerScore}`;
  } else {
    finalResult.textContent = `Game over! Computer wins: ${playerScore} - ${computerScore}`;
  }
}

// --- Main Game Logic ---
let playerScore = 0;
let computerScore = 0;
let round = 0;

introMessage();

const choiceButtons = document.querySelectorAll(".choice");
choiceButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (round >= 5) return;
    const player = btn.dataset.choice;
    const computer = computerChoice();
    const result = compare(player, computer);

    document.getElementById("roundResult").textContent =
      `You chose ${player}, Computer chose ${computer}. ` +
      (result === "tie" ? "It's a tie!" : `${result === "player" ? "You" : "Computer"} win this round.`);

    scoreBoard(result);

    if (round === 5) totalResult();
  });
});

// Exit button
document.getElementById("exit").addEventListener("click", () => {
  round = 5;
  totalResult();
});

// Restart button
document.getElementById("restart").addEventListener("click", () => {
   clear_Everything();
})

// clear everything 
function clear_Everything() {
    round = 0;
    playerScore = 0;
    computerScore = 0;
    document.getElementById("roundResult").textContent = "";
    document.getElementById("finalResult").textContent = "";
    document.getElementById("playerScore").textContent = 0;
    document.getElementById("computerScore").textContent = 0;
    document.getElementById("round").textContent = 0;
}