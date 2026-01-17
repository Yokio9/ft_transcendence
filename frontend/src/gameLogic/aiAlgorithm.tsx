import { forwardRef } from "react";
import * as G from "../definitions/gameplay";
import { Rowdies } from "next/font/google";
import { playerWin } from "./checkWin";

export function nextOpenRow(
	board: number[][],
	col: number
) {
	//debugger;
	for (let row = 0; row < G.ROW_COUNT; row++) {
		if (board[row][col] === G.EMPTY) return row;
	}
	return -1;
}

export function openCol(
	board: number[][]
) {
	const colArray: number[] = [];
	for (let col = 0; col < G.COL_COUNT; col++) {
		if (board[G.ROW_COUNT - 1][col] === G.EMPTY)
			colArray.push(col);
	}
	return colArray;
}

export function scorePosition(
	board: number[][],
	playerNumber: number
) {
	let score = 0;
	board.forEach(row => {
		if (row[G.ROW_COUNT / 2] === playerNumber) score++;
	});
	score *= 3;

	const window:number[] = [];
	for (let row = 0; row < G.ROW_COUNT; row++) {
		for (let col = 0; col < G.COL_COUNT - 3; col++) {
			for (let i = 0; i < G.WINDOW_LENGTH; i++) {
				window[i] = board[row][col + i];
			}
			console.log(`row ${row}`, window);
		}
		console.log();
	}
	return score;
}

export function evaluateWindow(
	window: number[],
	playerNumber: number
) {

}

function gameEnded(
	board: number[][],
	validCols: number[]
) {
	return (validCols.length === 0 || playerWin(board, G.PLAYER_ONE_NBR) || playerWin(board, G.PLAYER_TWO_NBR))
}

export function minmax(
	board: number[][],
	depth: number,
	alpha: number,
	beta: number,
	isMaximazingPlayer: boolean
) {
	const validCols = openCol(board);
	if (depth == 0 || gameEnded(board, validCols))
	{
		
	}

	return 1;
}
