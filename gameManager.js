import {checker} from './checker.js';

const rl =import(("readline-sync"));
const player1 = {name: 'Player 1', marker: "X"};
const player2 = {name:'Player 2',marker:"O"};
let currentPlayer=player1;
let currentInputX;
let currentInputY;

let gameState =
    {
        state:1,
        winStatus:null,
        numberOfRounds:0,
        winningPlayer:null,
    }
function switchPlayer()
{
    if(currentPlayer.name==='Player 1')
    {
        currentPlayer = player2;
    }
    else
    {
        currentPlayer = player1;
    }
}

const gameBoard =[[null,null,null],
                        [null,null,null],
                        [null,null,null]];


function showGameBoard()
{
    for(let x of gameBoard)
    {
        console.log(x);
    }
}


function updateState()
{
    gameState['numberOfRounds']++;
    if(gameState['numberOfRounds']>2 && checker.checkWin())
    {
        console.log('A player has won!')
        gameState["winStatus"] = "WON";
        gameState["winningPlayer"]= currentPlayer;
        gameState["state"] = 0;
    }
    else if(gameState['numberOfRounds']===9)
    {
        gameState["winStatus"]="Draw";
        gameState["state"] = 0;
    }


}
function playRound() {
    console.log(`${currentPlayer.name}s turn`)
    currentInputX = rl.question("Cordinate X:");
    currentInputY = rl.question("Cordinate Y :");

    try {
        setPlayerMarker(currentInputX, currentInputY);
        updateState();
        switchPlayer();
    }
    catch(err)
    {
        console.log(err.message);
    }
}
function setPlayerMarker()
{
    if(gameBoard[currentInputX][currentInputY]!==null)
    {
        throw new Error("Cannot Update A Existing Block");
    }
    else
    {
        gameBoard[currentInputX][currentInputY]=currentPlayer.marker;
    }
}
function initializeChecker()
{
    checker.setGameBoard(gameBoard);

}
initializeChecker();
while(gameState['state'])
{
    playRound();
    showGameBoard();
    console.log(gameState.valueOf());
}
