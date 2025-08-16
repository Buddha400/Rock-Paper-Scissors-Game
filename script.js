let userScore=0;
let compScore=0;
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScore1=document.querySelector("#user-score");
const compScore1=document.querySelector("#comp-score");

const getCompChoice=() => {
    const options=["rock", "paper", "scissors"];
    const randIdx=Math.floor(Math.random()*3);
    return options[randIdx];
}
const draw=()=>{
    msg.innerText="Game Was Draw! Play Again!";
    msg.style.backgroundColor="#081b31"; 
};
const showWinner=(userWin,userChoice,compChoice) => {
    if(userWin){
        userScore++;
        userScore1.innerText=userScore;
        msg.innerText=`You Win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
    }
    else{
        compScore++;
        compScore1.innerText=compScore;
        msg.innerText=`You Lose! ${compChoice} beats Your ${userChoice}`;
        msg.style.backgroundColor="red";
    }
}
const playGame=(userChoice) => {
    const compChoice= getCompChoice();
    if(userChoice === compChoice){
        draw();
    }
    else{
        let userWin = true;
        if(userChoice === "rock"){
            userWin=compChoice==="paper"?false:true;
            
        }
        else if(userChoice === "paper"){
            userWin=compChoice==="scissors"?false:true;

        }
        else{
            userWin=compChoice==="rock"?false:true;
        }
        showWinner(userWin,userChoice,compChoice);
    }
};
choices.forEach((choice) => {
    choice.addEventListener("click",() => {
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    });
});