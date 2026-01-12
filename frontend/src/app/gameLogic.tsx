import { Dispatch, SetStateAction } from "react";

function checkVertical(board: number[][], line: number, length: number, playerNumber: number) {
	let colorFound = 1;
	let i = length - 1;

	while (i >= 0 && board[i][line] === playerNumber)
	{
		colorFound++;
		i--;
	}

	i = length + 1;
	while (i < 6 && board[i][line] === playerNumber)
	{
		colorFound++;
		i++;
	}

	if (colorFound >= 4)
		return true;
	return false;
}

function checkHorizontal(board: number[][], line: number, length: number, playerNumber: number) {
	let colorFound = 1;
	let i = line - 1;

	while (i >= 0 && board[length][i] === playerNumber)
	{
		colorFound++;
		i--;
	}

	i = line + 1;
	while (i < 7 && board[length][i] === playerNumber)
	{
		colorFound++;
		i++;
	}

	if (colorFound >= 4)
		return true;
	return false;
}

function checkUpwardDiagonal(board: number[][], line: number, length: number, playerNumber: number) {
	let colorFound = 1;
	let i = length - 1;
	let j = line - 1;

	while (i >= 0 && j >= 0 && board[i][j] === playerNumber)
	{
		colorFound++;
		i--;
		j--;
	}

	i = length + 1;
	j = line + 1;
	while (i < 6 && j < 7 && board[i][j] === playerNumber)
	{
		colorFound++;
		i++;
		j++;
	}

	if (colorFound >= 4)
		return true;
	return false;
}

function checkDownwardDiagonal(board: number[][], line: number, length: number, playerNumber: number) {
	let colorFound = 1;
	let i = length - 1;
	let j = line + 1;

	while (i >= 0 && j <= 7 && board[i][j] === playerNumber)
	{
		colorFound++;
		i--;
		j++;
	}

	i = length + 1;
	j = line - 1;
	while (i < 6 && j >= 0 && board[i][j] === playerNumber)
	{
		colorFound++;
		i++;
		j--;
	}

	if (colorFound >= 4)
		return true;
	return false;
}

export function playerWin(board: number[][], line: number, length: number, playerNumber: number, setWin: Dispatch<SetStateAction<number>>) {
	if (checkHorizontal(board, line, length, playerNumber)
			|| checkVertical(board, line, length, playerNumber)
			|| checkUpwardDiagonal(board, line, length, playerNumber)
			|| checkDownwardDiagonal(board, line, length, playerNumber))
		setWin(playerNumber);
}

export function localGameplay(
	colors: string[],
	setColors: Dispatch<SetStateAction<string[]>>,
	player: string,
	setPlayer: Dispatch<SetStateAction<string>>,
	board: number[][],
	setBoard: Dispatch<SetStateAction<number[][]>>,
	line: number,
	playerNumber: number,
	setPlayerNumber: React.Dispatch<React.SetStateAction<number>>,
	mode: string
) {
	debugger;
	const player1 = 'bg-red-600';
	const player2 = 'bg-yellow-300';

	if (colors.length === 6)
		return;
	const colorsCopy = [...colors];
	colorsCopy.push(player);
	setColors([
		...colorsCopy
	])
	const copy = board.map(row => [...row]);
	if (player == player1)
	{
		copy[colors.length][line] = playerNumber;
		setPlayer(player2);
		setPlayerNumber(2);
	}
	else
	{
		copy[colors.length][line] = playerNumber;
		setPlayer(player1);
		setPlayerNumber(1);
	}
	setBoard(copy);
	if (mode === 'ai')
		aiGameplay(colorsCopy, setColors, 'bg-yellow-300', setPlayer, copy, setBoard, 0, 2, setPlayerNumber);
}

export function aiGameplay (
	colors: string[],
	setColors: Dispatch<SetStateAction<string[]>>,
	player: string,
	setPlayer: Dispatch<SetStateAction<string>>,
	board: number[][],
	setBoard: Dispatch<SetStateAction<number[][]>>,
	line: number,
	playerNumber: number,
	setPlayerNumber: React.Dispatch<React.SetStateAction<number>>,
) {
	debugger;
	const player1 = 'bg-red-600';
	const player2 = 'bg-yellow-300';

	if (colors.length === 6)
		return;
	setColors([
		...colors, player
	])
	const copy = board.map(row => [...row]);
	if (player == player1)
	{
		copy[colors.length][line] = playerNumber;
		setPlayer(player2);
		setPlayerNumber(2);
	}
	else
	{
		copy[colors.length][line] = playerNumber;
		setPlayer(player1);
		setPlayerNumber(1);
	}
	setBoard(copy);
}