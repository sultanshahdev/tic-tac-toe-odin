
    let checker= (()=>{
    let gameBoard   = null;


    function checkLine(a, b, c) {
        return a !== null && a === b && a === c;
    }

    function checkColumns() {
        for (let j = 0; j < 3; j++) {
            if (checkLine(
                gameBoard[0][j],
                gameBoard[1][j],
                gameBoard[2][j]
            )) {
                return true;
            }
        }

        return false;
    }

    function checkRows() {
        for (let i = 0; i < 3; i++) {
            if (checkLine(
                gameBoard[i][0],
                gameBoard[i][1],
                gameBoard[i][2]
            )) {
                return true;
            }
        }

        return false;
    }

    function checkDiagonals() {
        return checkLine(gameBoard[0][0], gameBoard[1][1], gameBoard[2][2]) ||
            checkLine(gameBoard[0][2], gameBoard[1][1], gameBoard[2][0]);
    }

    function checkWin() {
        return checkColumns() || checkRows() || checkDiagonals();
    }



    function setGameBoard(board)
    {
        gameBoard = board;
    }

    function getGameBoard()
    {
        return gameBoard;
    }



    return {checkWin,setGameBoard,getGameBoard}



})();





































const player1 = {name: 'Player 1', marker: "X"};
const player2 = {name:'Player 2',marker:"O"};
let gameBoard =
    [[null,null,null],
        [null,null,null],
        [null,null,null]];

let currentPlayer = player1 ;

let state =document.querySelector('.state');

let gameState =
    {
        state:0,
        winStatus:null,
        numberOfRounds:0,
        winningPlayer:null,
    }

let tileElements = [];

const gameBoardElement = document.querySelector('.game-board');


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

function initializeChecker()
{
    checker.setGameBoard(gameBoard);

}

function drawScreen()
{
    gameBoardElement.innerHTML = '';
    tileElements = [];
    createTiles();
    addTilesToUi();
}
function createTiles()
{
    for(let i=0;i<gameBoard.length;i++)
    {
        for(let j=0;j<gameBoard[0].length;j++)
        {
            tileElements.push(createTileElement(i,j,gameBoard[i][j]));
        }
    }

}
function addTilesToUi() {
    if(tileElements!==undefined)
    {
        tileElements.forEach((tileEl)=>{gameBoardElement.appendChild(tileEl)});
    }


}
function createTileElement(i,j,value)
{
    let tileElement = document.createElement('div');
    tileElement.classList.add('tile');
    tileElement.setAttribute('id',`${i}${j}`);
    if(value===null)
    {
        tileElement.textContent= '';
    }
    else
    {
        tileElement.textContent=value;
    }
    tileElement.addEventListener('click',(e)=>{gameEventHandler(e)});

    return tileElement;
}
function showState()
{
    state.innerText = gameState.valueOf();
}


    function showIfWinOrDraw() {
        if(gameState['state']===1)
        {
            state.innerText = `${gameState["winningPlayer"].name} has won`
        }
        else if(gameState['state']===-1)
        {
            state.innerText = `Its a draw!`
        }
    }

    function gameEventHandler(e)
{
    try {
        updateGameBoard(e)
        drawScreen();
        updateState();
        switchPlayer();
        showIfWinOrDraw();
    }
    catch (e)
    {
        console.log(e.message);
    }
}

function tileIsEmpty(x,y) {
    return gameBoard[x][y] === null;
}

function updateState()
{
    gameState['numberOfRounds']++;
    if(gameState['numberOfRounds']>2 && checker.checkWin())
    {
        console.log('A player has won!')
        gameState["winStatus"] = "WON";
        gameState["winningPlayer"]= currentPlayer;
        gameState["state"] = 1;
    }
    else if(gameState['numberOfRounds']===9)
    {
        gameState["winStatus"]="Draw";
        gameState["state"] = -1;
    }


}

function updateGameBoard(e)
{
    let coordinates = e.target.getAttribute('id').split('');
    if(!tileIsEmpty(coordinates[0],coordinates[1]))
    {
        throw new Error('Cannot Place Marker On Existing Tile');
    }
    else
    {
        gameBoard[coordinates[0]][coordinates[1]] = currentPlayer.marker;
    }

}
initializeChecker();
drawScreen();