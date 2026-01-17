import { Dispatch, SetStateAction } from "react";
import { COL_COUNT, ROW_COUNT } from "../definitions/gameplay";

function checkVertical(board: number[][], playerNumber: number) {
	for (let row = 0; row < ROW_COUNT; row++) {
		for (let col = 0; col < COL_COUNT - 3; col++) {
			if (board[row][col] === playerNumber
					&& board[row][col + 1] === playerNumber
					&& board[row][col + 2] === playerNumber
					&& board[row][col + 3] === playerNumber)
				return true;
		}
	}
	return false;
}

function checkHorizontal(board: number[][], playerNumber: number) {
	for (let col = 0; col < COL_COUNT; col++) {
		for (let row = 0; row < ROW_COUNT - 2; row++) {
			if (board[row][col] === playerNumber
					&& board[row + 1][col] === playerNumber
					&& board[row + 2][col] === playerNumber
					&& board[row + 3][col] === playerNumber)
				return true;
		}
	}
	return false;
}

function checkUpwardDiagonal(board: number[][], playerNumber: number) {
	for (let row = 0; row < ROW_COUNT - 3; row++) {
		for (let col = 0; col < COL_COUNT - 3; col++) {
			if (board[row][col] === playerNumber
					&& board[row + 1][col + 1] === playerNumber
					&& board[row + 2][col + 2] === playerNumber
					&& board[row + 3][col + 3] === playerNumber)
				return true;
		}
	}
	return false;
}

function checkDownwardDiagonal(board: number[][], playerNumber: number) {
	for (let row = 3; row < ROW_COUNT; row++) {
		for (let col = 0; col < COL_COUNT - 3; col++) {
			if (board[row][col] === playerNumber
					&& board[row - 1][col + 1] === playerNumber
					&& board[row - 2][col + 2] === playerNumber
					&& board[row - 3][col + 3] === playerNumber)
				return true;
		}
	}
	return false;
}

export function playerWin(
	board: number[][],
	playerNumber: number,
) {
	return (checkHorizontal(board, playerNumber)
				|| checkVertical(board, playerNumber)
				|| checkUpwardDiagonal(board, playerNumber)
				|| checkDownwardDiagonal(board, playerNumber))
}
