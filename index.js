function getComputerChoice(){
    const rndmNo = Math.floor(Math.random()*3);
    switch(rndmNo){
        case 0 :
            return "rock";
        case 1:
            return "paper";
        case 2:
            return "scissors";
    }


}



function getHumanChoice(){
    const userinput = prompt("Enter Your Choice : Rock , Paper , Scissors ")
    return userinput.toLowerCase();


}


let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice){
    if(humanChoice===computerChoice){
        return "it's a tie";
    }
    else if(computerChoice==="rock" &&  humanChoice==="scissors"){
        computerScore++;
        return "You lose ! Rock beats Scissors";

    }
    else if(computerChoice==="paper" &&  humanChoice==="rock"){
        computerScore++;
        return "you lose ! Paper beats Rock";
    }
    else if(computerChoice==="scissors" && humanChoice==="paper"){
        computerScore++;
        return "you lose ! Scissors beats Peaper"

    }
    else{
        humanScore++
        return `You Won ${humanChoice} beats ${computerChoice}`
    }
    


}
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();
const result = playRound(humanSelection,computerSelection);
console.log(result);
console.log("Human Score:" , humanScore);
console.log("Computer Score: ", computerScore);

