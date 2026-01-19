function checkVertical(board: number[][], col: number, row: number, playerNumber: number): boolean {
  let colorFound = 1;
  let i = row - 1;

  while (i >= 0 && board[i][col] === playerNumber) {
    colorFound++;
    i--;
  }

  i = row + 1;
  while (i < 6 && board[i][col] === playerNumber) {
    colorFound++;
    i++;
  }

  return colorFound >= 4;
}

function checkHorizontal(board: number[][], col: number, row: number, playerNumber: number): boolean {
  let colorFound = 1;
  let i = col - 1;

  while (i >= 0 && board[row][i] === playerNumber) {
    colorFound++;
    i--;
  }

  i = col + 1;
  while (i < 7 && board[row][i] === playerNumber) {
    colorFound++;
    i++;
  }

  return colorFound >= 4;
}

function checkUpwardDiagonal(board: number[][], col: number, row: number, playerNumber: number): boolean {
  let colorFound = 1;
  let i = row - 1;
  let j = col - 1;

  while (i >= 0 && j >= 0 && board[i][j] === playerNumber) {
    colorFound++;
    i--;
    j--;
  }

  i = row + 1;
  j = col + 1;
  while (i < 6 && j < 7 && board[i][j] === playerNumber) {
    colorFound++;
    i++;
    j++;
  }

  return colorFound >= 4;
}

function checkDownwardDiagonal(board: number[][], col: number, row: number, playerNumber: number): boolean {
  let colorFound = 1;
  let i = row - 1;
  let j = col + 1;

  while (i >= 0 && j < 7 && board[i][j] === playerNumber) {
    colorFound++;
    i--;
    j++;
  }

  i = row + 1;
  j = col - 1;
  while (i < 6 && j >= 0 && board[i][j] === playerNumber) {
    colorFound++;
    i++;
    j--;
  }

  return colorFound >= 4;
}

export function checkWinner(board: number[][], col: number, row: number, playerNumber: number): boolean {
  return (
    checkHorizontal(board, col, row, playerNumber) ||
    checkVertical(board, col, row, playerNumber) ||
    checkUpwardDiagonal(board, col, row, playerNumber) ||
    checkDownwardDiagonal(board, col, row, playerNumber)
  );
}