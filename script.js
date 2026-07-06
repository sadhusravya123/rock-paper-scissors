let playerScore = 0;
let computerScore = 0;
let round = 0;

const choices = ["Rock", "Paper", "Scissors"];

function playGame(playerChoice) {

    round++;

    const computerChoice = choices[Math.floor(Math.random() * choices.length)];

    document.getElementById("playerChoice").innerHTML =
        "Your Choice: " + playerChoice;

    document.getElementById("computerChoice").innerHTML =
        "Computer Choice: " + computerChoice;

    let result = "";

    if (playerChoice === computerChoice) {

        result = "🤝 It's a Draw!";

    }
    else if (
        (playerChoice === "Rock" && computerChoice === "Scissors") ||
        (playerChoice === "Paper" && computerChoice === "Rock") ||
        (playerChoice === "Scissors" && computerChoice === "Paper")
    ) {

        playerScore++;
        result = "🎉 You Win!";

    }
    else {

        computerScore++;
        result = "💻 Computer Wins!";

    }

    document.getElementById("winner").innerHTML =
        result + "<br>Round: " + round;

    document.getElementById("playerScore").innerHTML =
        playerScore;

    document.getElementById("computerScore").innerHTML =
        computerScore;

}

function resetGame() {

    playerScore = 0;
    computerScore = 0;
    round = 0;

    document.getElementById("playerScore").innerHTML = "0";
    document.getElementById("computerScore").innerHTML = "0";

    document.getElementById("playerChoice").innerHTML =
        "Your Choice: -";

    document.getElementById("computerChoice").innerHTML =
        "Computer Choice: -";

    document.getElementById("winner").innerHTML =
        "Make Your Move!";
}
