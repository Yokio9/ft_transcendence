import { Dispatch, SetStateAction } from "react";
import { playerWin } from "@/src/gameLogic/checkWin";
import * as G from "../definitions/gameplay";

export function addColor(
	player: string,
	index: number,
	colors: string[],
	setColors: Dispatch<SetStateAction<string[][]>>,
	setLine: Dispatch<SetStateAction<number>>,
	setCol: Dispatch<SetStateAction<number>>,
) {
	debugger;
	if (colors.length === G.ROW_COUNT)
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
	return Math.floor(Math.random() * G.COL_COUNT);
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
	if (colors[index].length === G.ROW_COUNT)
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
	const copy = board.map(row => [...row]);
	if (player === G.PLAYER_ONE_COLOR)
	{
		copy[row][col] = playerNumber;
		playerWin(copy, col, row, playerNumber, setWin);
		setPlayer(G.PLAYER_TWO_COLOR);
		setPlayerNumber(2);
	}
	else
	{
		copy[row][col] = playerNumber;
		playerWin(copy, col, row, playerNumber, setWin);
		setPlayer(G.PLAYER_ONE_COLOR);
		setPlayerNumber(1);
	}
	setBoard(copy);
}

/* export function nextOpenRow(
	board: number[][],
	col: number
) {

}

 */