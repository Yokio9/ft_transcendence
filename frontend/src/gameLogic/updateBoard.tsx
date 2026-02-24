import { Dispatch, SetStateAction } from "react";
import { playerWin } from "@/src/gameLogic/checkWin";
import {
	PLAYER_ONE_COLOR,
	PLAYER_ONE_NBR,
	PLAYER_TWO_COLOR,
	PLAYER_TWO_NBR,
	ROW_COUNT
} from "../definitions/game";

export function addColor(
	player: string,
	index: number,
	colors: string[],
	setColors: Dispatch<SetStateAction<string[][]>>,
	setLine: Dispatch<SetStateAction<number>>,
	setCol: Dispatch<SetStateAction<number>>,
) {
	if (colors.length === ROW_COUNT)
		return;

	setColors(prevColors => {
		const newColors = [...prevColors];
		newColors[index] = [...colors, player];
		return newColors;
	})

	setLine(index);
	setCol(colors.length);
}

export function aiAddColor(
	player: string,
	colors: string[][],
	index: number,
	setColors: Dispatch<SetStateAction<string[][]>>,
	setLine: Dispatch<SetStateAction<number>>,
	setCol: Dispatch<SetStateAction<number>>,
) {
	if (colors[index].length === ROW_COUNT)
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
	oldBoard: number[][],
	setBoard: Dispatch<SetStateAction<number[][]>>,
	row: number,
	col: number,
	playerNumber: number,
	setPlayerNumber: React.Dispatch<React.SetStateAction<number>>,
	setWin: Dispatch<SetStateAction<number>>,
	colors: string[][]
) {
	const newBoard = oldBoard.map(row => [...row]);
	if (player === PLAYER_ONE_COLOR)
	{
		newBoard[row][col] = playerNumber;
		if (playerWin(newBoard, playerNumber))
			setWin(playerNumber);
		setPlayer(PLAYER_TWO_COLOR);
		setPlayerNumber(PLAYER_TWO_NBR);
	}
	else
	{
		newBoard[row][col] = playerNumber;
		if (playerWin(newBoard, playerNumber))
			setWin(playerNumber);
		setPlayer(PLAYER_ONE_COLOR);
		setPlayerNumber(PLAYER_ONE_NBR);
	}
	if (colors.every(column => column.length === 6))
		setWin(3);
	setBoard(newBoard);
}
