let boxes = document.querySelectorAll('.box');
let resetButton = document.getElementById('reset');
let turnO = true;
const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];
boxes.forEach((box, index) => {
    box.addEventListener('click', () => { 
       console.log('box was clicked:');
       if(turnO){
        box.innerText = 'O';
        turnO = false;
       }
         else{ 
        box.innerText = 'X';
        turnO = true;
       }
       box.disabled = true;
       checkWin();
    });
    });
    const checkWin = () => {
        for (let pattern of winningCombinations) {
            const [a, b, c] = pattern;  
            if (  
                boxes[a].innerText &&
                boxes[a].innerText === boxes[b].innerText &&
                boxes[a].innerText === boxes[c].innerText
            ) {
                alert(`Player ${boxes[a].innerText} wins!`);
                resetGame();
                return;
            }
        }
        if (Array.from(boxes).every(box => box.innerText)) {
            alert("It's a draw!");
            resetGame();
        }
    };
    const resetGame = () => {
        boxes.forEach(box => {
            box.innerText = '';
            box.disabled = false;
        });
        turnO = true;
    };
    resetButton.addEventListener('click', resetGame); 
       