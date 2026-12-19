const choiceButtons=document.querySelectorAll(".choice");
const roundText=document.getElementById("round-text");
const resultText=document.getElementById("result");
const playerScoreText=document.getElementById("player-score");
const computerScoreText=document.getElementById("computer-score");
const resetButton=document.getElementById("reset");

const choices=["pierre","feuille","ciseaux"];
let playerScore=0;
let computerScore=0;

function playRound(playerChoice){
  const computerChoice=choices[Math.floor(Math.random()*3)];
  let result;
  if (playerChoice==computerChoice) {
    result="Égalité !";
  } else if (
    (playerChoice=="pierre" && computerChoice=="ciseaux") ||
    (playerChoice=="feuille" && computerChoice=="pierre") ||
    (playerChoice=="ciseaux" && computerChoice =="feuille")
  ) {
    result="Gagné!";
    playerScore++;
  } else {
    result="Perdu!";
    computerScore++;
  }

  roundText.textContent="Tu as joué "+playerChoice+", l’ordinateur a joué "+computerChoice+".";
  resultText.textContent=result;
  playerScoreText.textContent=playerScore;
  computerScoreText.textContent=computerScore;
}

for (let i=0;i<choiceButtons.length;i++){
  choiceButtons[i].addEventListener("click",function(){
    playRound(choiceButtons[i].getAttribute("data-choice"));
  });
}

resetButton.addEventListener("click",function(){
  playerScore=0;
  computerScore=0;
  playerScoreText.textContent=0;
  computerScoreText.textContent=0;
  roundText.textContent="À toi de jouer !";
  resultText.textContent="";
});