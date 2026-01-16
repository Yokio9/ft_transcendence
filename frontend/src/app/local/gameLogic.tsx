import { Dispatch, SetStateAction } from "react";
import { playerWin } from "@/src/gameLogic/checkWin";

export function addColor(
	player: string,
	index: number,
	colors: string[],
	setColors: Dispatch<SetStateAction<string[][]>>,
	setLine: Dispatch<SetStateAction<number>>,
	setCol: Dispatch<SetStateAction<number>>,
) {
	debugger;
	if (colors.length === 6)
		return;

	setColors(prevColors => {
		const newColors = [...prevColors];
		newColors[index] = [...colors, player];
		return newColors;
	})

	setLine(index);
	setCol(colors.length);
}

function minmax() {
	return Math.floor(Math.random() * 6);
}

export function aiAddColor(
	player: string,
	colors: string[][],
	setColors: Dispatch<SetStateAction<string[][]>>,
	setLine: Dispatch<SetStateAction<number>>,
	setCol: Dispatch<SetStateAction<number>>,
) {
	debugger;
	const index = minmax();
	if (colors[index].length === 6)
		return;

	setColors(prevColors => {
		const newColors = [...prevColors];
		newColors[index] = [...colors[index], player];
		return newColors;
	})

	setLine(index);
	setCol(colors[index].length);
	return;
}

export function updateBoard(
	player: string,
	setPlayer: Dispatch<SetStateAction<string>>,
	board: number[][],
	setBoard: Dispatch<SetStateAction<number[][]>>,
	row: number,
	col: number,
	playerNumber: number,
	setPlayerNumber: React.Dispatch<React.SetStateAction<number>>,
	setWin: Dispatch<SetStateAction<number>>
) {
	debugger;
	const player1 = 'bg-red-600';
	const player2 = 'bg-yellow-300';
	const copy = board.map(row => [...row]);
	if (player === player1)
	{
		copy[row][col] = playerNumber;
		playerWin(copy, col, row, playerNumber, setWin);
		setPlayer(player2);
		setPlayerNumber(2);
	}
	else
	{
		copy[row][col] = playerNumber;
		playerWin(copy, col, row, playerNumber, setWin);
		setPlayer(player1);
		setPlayerNumber(1);
	}
	setBoard(copy);
}