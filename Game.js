/* Building rock-paper-scissor game. */

/* Score updation */
let userScore=0;
let compScore=0;

/* Getting choices */

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScorepara=document.querySelector("#Your-score");
const compScorepara=document.querySelector("#comp-score");

const genCompchoice=()=>{
    const options=["rock","paper","scissors"];
    // randomly generate rock, paper, scissors
    const ranIdx=Math.floor(Math.random() * 3);      // produce random whole number between 0 to 2 which will act index of an array here
    return options[ranIdx];
} 

const drawGame=()=>{
    console.log("Game was draw.");
    msg.innerText="Game was draw";
    msg.style.backgroundColor="blue";
}

// Display the message
const showWinner=(userWin,userchoice,compchoice)=>{
    if(userWin){
        userScore++;
        userScorepara.innerText=userScore;
        msg.innerText=`You Win! Your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor="green";
    }else{
        compScore++;
        compScorepara.innerText=compScore;
        console.log("You lose");
        msg.innerText=`You Lose! ${compchoice} beats your ${userchoice}`;
        msg.style.backgroundColor="red";
    }
};

const playGame=(userchoice)=>{
    console.log("user choice=",userchoice);
    // Generate comp choice
    const compchoice=genCompchoice();
    console.log("Comp choice:",compchoice);

    if(userchoice==compchoice){
        // Draw game
        drawGame();
    }else{
        userWin=true;
        if(userchoice==="rock"){
            // user=rock,comp can choose either scissors or paper
            userWin=compchoice==="paper" ? false : true;    // if compchoice=paper them comp win win otherwise user will win
        }else if(userchoice==="paper"){
            //user=paper,comp can choose either rock or scissors
            userWin= compchoice==="scissors" ? false :true ;
        }else{
            // user=scissors,comp can choose either rock or paper
            userWin=compchoice==="rock" ? false : true;
        }
        showWinner(userWin,userchoice,compchoice);
    }
};

choices.forEach((choice)=>{
    console.log(choice);
    choice.addEventListener("click",()=>{
        const userchoice=choice.getAttribute("id");
        playGame(userchoice);
    });
});
