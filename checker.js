
export let checker= (()=>{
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





