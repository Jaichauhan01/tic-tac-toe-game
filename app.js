let boxes = document.querySelectorAll(".box");
let msg = document.querySelector("#msg");
let msgContainer = document.querySelector(".msg-container");
let reset =  document.querySelector("#reset");
let newGame = document.querySelector("#newGame");


turnO=true;

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

boxes.forEach( (box)=> {
    box.addEventListener("click", ()=>{
    if(turnO){
        box.innerText="O";
        turnO = false;
    }
    else{
        box.innerText = "X";
        turnO = true;
    }
    box.disabled=true;
    checkwin();
    });
});

const checkwin = ()=> {
    for(pattern of winPatterns){
    let pos1val = boxes[pattern[0]].innerText;
    let pos2val = boxes[pattern[1]].innerText;
    let pos3val = boxes[pattern[2]].innerText;
    if(pos1val !="" && pos2val !="" && pos3val !=""){
        if(pos1val === pos2val && pos2val===pos3val){
          showWinner(pos1val)
          
        }

    }
    }
};

let disablebtn = () => {
 for(let box of boxes){
    box.disabled=true;
 }
};

let enablebtn = () =>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText=""
    }
};

const showWinner = (winner) => {
msg.innerText = (`congratulations winner is ${winner}`);
msgContainer.classList.remove("hide");
newGame.classList.remove("hide");
document.getElementById("reset").style.display = "none";



disablebtn();
};

let resetGame = () =>{
 turnO = true;
 enablebtn();
 msgContainer.classList.add("hide");
 newGame.classList.add("hide");
 document.getElementById("reset").style.display="inline-block";
};
reset.addEventListener("click", resetGame);
newGame.addEventListener("click",resetGame);


