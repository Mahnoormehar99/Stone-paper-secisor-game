console.log("Welcome to the Stone Paper Scissors Game!");

let userScore = 0;
let computerScore = 0;

const choices= document.querySelectorAll('.choice');
const msg = document.querySelector('#msg');
const userscorepara= document.querySelector('#user-score');
const computerscorepara= document.querySelector('#computer-score');

const drawgame = () => {
    console.log("It's a draw!");
    msg.innerText = "It's a draw!";
    msg.style.backgroundColor = "blue";
}
const showWinner = (userwinner) => {
    if (userwinner) {
        userScore++;
        userscorepara.innerText = userScore;
        console.log("you wins!");
        msg.innerText = "You win!";
        msg.style.backgroundColor = "green";
    } else {
        computerScore++;
        computerscorepara.innerText = computerScore;
        console.log("Computer wins!");
        msg.innerText = "Computer wins!";
        msg.style.backgroundColor = "red";
    }
}

const gencomputerChoice = () => {
    const choices = ['stone', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

const playgame = (userChoice) => {
    const computerChoice = gencomputerChoice();
    console.log(`User choice: ${userChoice}`);
    console.log(`Computer choice: ${computerChoice}`);

    if (userChoice === computerChoice) {
        drawgame();
    }
    else
{
    let userwinner=true;
    if(userChoice==="rock")
{
    userwinner= computerChoice==="paper"?false:true;
}

else if(userChoice==="paper")
{
    userwinner= computerChoice==="scissors"?false:true;
}
else{
    userwinner= computerChoice==="rock"?false:true;
}

showWinner(userwinner);
}
}

choices.forEach(choice => {
    choice.addEventListener('click', () => {
        const userChoice = choice.getAttribute("id");
        playgame(userChoice);
    });
});