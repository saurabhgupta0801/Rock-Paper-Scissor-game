let user=0;
let comp=0;

const choices=document.querySelectorAll(".choice");


const showWinner =(UserWin) => {
    if(UserWin){
        console.log("You Win")
        document.querySelector("#msg").innerText="You won";
        user= user+1;
        document.querySelector("#user-score").innerText=user;
         document.querySelector("#msg").style.backgroundColor ="green";
    }
    else{
        console.log("Computer Wins")
        document.querySelector("#msg").innerText="Computer Won";
        comp=comp+1;
        document.querySelector("#comp-score").innerText=comp;
         document.querySelector("#msg").style.backgroundColor ="red";
    }

};

const drawGame = ()=>{
    console.log("Game Was draw")
document.querySelector("#msg").innerText="Game Draw. Play Again";
 document.querySelector("#msg").style.backgroundColor ="#081b31";
};


const genCompChoice = ()=>{
    const options=["rock","papper","scissors"];
    const randomIndex= Math.floor(Math.random()*3);
    return options[randomIndex];
    // rock, papper, scissor
}

const playGame = (userChoice) =>{
    console.log("userChoice", userChoice)
    //genrate comp choice
      const CompChoice=genCompChoice();
      console.log("Computer Choice", CompChoice)

      if(userChoice === CompChoice){
      drawGame();
      }
      else{
        let UserWin = true;
        if(userChoice==="rock"){
           UserWin= CompChoice === "paper" ? false : true;
        }
        else if(userChoice=== "paper"){
            UserWin = CompChoice === "scissors" ? false : true;
        }
        else{
            UserWin = CompChoice ==="rock" ? false : true;
        }
         showWinner(UserWin);
      }
       

}

choices.forEach((choice)=>{
    choice.addEventListener("click", () => {
        const choiceId= choice.getAttribute("id");
    console.log("choice was clicked", choiceId)
    playGame(choiceId);
    });
});

