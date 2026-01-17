import { playerWin } from "./checkWin";
import { COL_COUNT, EMPTY, Move, PLAYER_ONE_NBR, PLAYER_TWO_NBR, ROW_COUNT, WINDOW_LENGTH } from "../definitions/game";

export function nextOpenRow(
	board: number[][],
	col: number
) {
	for (let row = 0; row < ROW_COUNT; row++) {
		if (board[row][col] === EMPTY) return row;
	}
	return -1;
}

export function openCol(
	board: number[][]
) {
	const colArray: number[] = [];
	for (let col = 0; col < COL_COUNT; col++) {
		if (board[ROW_COUNT - 1][col] === EMPTY)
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
		if (row[ROW_COUNT / 2] === playerNumber) score++;
	});
	score *= 3;

	const window:number[] = [];
	//console.log('ROW ROW ROW ROW ROW ROW ROW ROW ROW ROW ROW ROW');
	for (let row = 0; row < ROW_COUNT; row++) {
		for (let col = 0; col < COL_COUNT - 3; col++) {
			for (let i = 0; i < WINDOW_LENGTH; i++) {
				window[i] = board[row][col + i];
			}

			//console.log(`row ${row}`, window, 'window score', evaluateWindow(window, playerNumber));
			score += evaluateWindow(window, playerNumber);
		}
		//console.log();
	}

	//console.log('COL COL COL COL COL COL COL COL COL COL COL COL');
	for (let col = 0; col < COL_COUNT; col++) {
		for (let row = 0; row < ROW_COUNT - 3; row++) {
			for (let i = 0; i < WINDOW_LENGTH; i++) {
				window[i] = board[row + i][col];
			}
			//console.log(`col ${col}`, window, 'window score', evaluateWindow(window, playerNumber));
			score += evaluateWindow(window, playerNumber);
		}
		//console.log();
	}

	for (let row = 0; row < ROW_COUNT - 3; row++) {
		for (let col = 0; col < COL_COUNT - 3; col++) {
			for (let i = 0; i < WINDOW_LENGTH; i++) {
				window[i] = board[row + i][col + i];
			}
			score += evaluateWindow(window, playerNumber);
		}
	}

	for (let row = 0; row < ROW_COUNT - 3; row++) {
		for (let col = 0; col < COL_COUNT - 3; col++) {
			for (let i = 0; i < WINDOW_LENGTH; i++) {
				window[i] = board[row + 3 - i][col + i];
			}
			score += evaluateWindow(window, playerNumber);
		}
	}
	return score;
}

export function evaluateWindow(
	window: number[],
	playerNumber: number
) {
	let score = 0;
	let playerCount = 0;
	let oppCount = 0;
	let emptyCount = 0;
	const oppNumber = playerNumber === PLAYER_ONE_NBR ? PLAYER_TWO_NBR : PLAYER_ONE_NBR;

	for (let i = 0; i < WINDOW_LENGTH; i++)
	{
		if (window[i] === playerNumber) playerCount++;
		else if (window[i] === oppNumber) oppCount++;
		else emptyCount++;
	}

	if (playerCount === 4) score += 100;
	else if (playerCount === 3 && emptyCount === 1) score += 5;
	else if (playerCount === 2 && emptyCount === 2) score += 2;
	else if (oppCount === 3 && emptyCount === 1) score -= 4;

	return score;
}

function end(
	board: number[][],
	validCols: number[]
) {
	return (validCols.length === 0
					|| playerWin(board, PLAYER_ONE_NBR)
					|| playerWin(board, PLAYER_TWO_NBR))
}

export function minmax(
	board: number[][],
	depth: number,
	alpha: number,
	beta: number,
	isMaximazingPlayer: boolean,
) {
	const validCols = openCol(board);
	const isEnd = end(board, validCols);
	if (depth == 0 || isEnd)
	{
		const move: Move = {col: -1, score: 0}
		if (isEnd)
		{
			if (playerWin(board, PLAYER_ONE_NBR))
				move.score = -Infinity;
			else if (playerWin(board, PLAYER_TWO_NBR))
				move.score = Infinity;
		}
		else
			move.score = scorePosition(board, PLAYER_TWO_NBR);
		return move;
	}

	if (isMaximazingPlayer)
	{
		let value = -Infinity;
		let bestCol = validCols[Math.floor(Math.random() * validCols.length)];
		for (let i = 0; i < validCols.length; i++)
		{
			const row = nextOpenRow(board, validCols[i]);
			const copyBoard = board.map(row => [...row]);
			copyBoard[row][validCols[i]] = PLAYER_TWO_NBR;
			const result = minmax(copyBoard, depth - 1, alpha, beta, !isMaximazingPlayer);
			const newScore = result.score;
			if (newScore > value)
			{
				value = newScore;
				bestCol = validCols[i];
			}
			alpha = Math.max(alpha, value);
			if (alpha >= beta) break;
		}
		const move: Move = {col: bestCol, score: value};
		return move;
	}
	else
	{
		let value = Infinity;
		let bestCol = validCols[Math.floor(Math.random() * validCols.length)];
		for (let i = 0; i < validCols.length; i++)
		{
			const row = nextOpenRow(board, validCols[i]);
			const copyBoard = board.map(row => [...row]);
			copyBoard[row][validCols[i]] = PLAYER_ONE_NBR;
			const result = minmax(copyBoard, depth - 1, alpha, beta, !isMaximazingPlayer);
			const newScore = result.score;
			if (newScore < value)
			{
				value = newScore;
				bestCol = validCols[i];
			}
			beta = Math.min(beta, value);
			if (alpha >= beta) break;
		}
		const move: Move = {col: bestCol, score: value};
		return move;
	}
}
