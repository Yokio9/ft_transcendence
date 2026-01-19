'use client'
import Circle from "./Circle"
import { useState } from "react";
import { addColor, playerWin } from "@/src/app/local/gameLogic";

export default function BoardCol ({
	player = '',
	setPlayer,
	board = [],
	setBoard,
	win,
	setWin,
	line = 0,
	playerNumber,
	setPlayerNumber,
	onMove
} : {
	player: string,
	setPlayer: React.Dispatch<React.SetStateAction<string>>,
	board: number[][],
	setBoard: React.Dispatch<React.SetStateAction<number[][]>>,
	win: number,
	setWin: React.Dispatch<React.SetStateAction<number>>,
	line: number,
	playerNumber: number
	setPlayerNumber: React.Dispatch<React.SetStateAction<number>>
	onMove?: (col: number) => void
}) {

	const [colors, setColors] = useState<string[]>([]);

	const getColor = (row: number) => {
	const cell = board[row]?.[line];
	if (cell === 1) return 'bg-red-600';
	if (cell === 2) return 'bg-yellow-400';
	return '';
	};

	const showColor = (idx: number) => {
	if (onMove) 
		return getColor(idx);
	else
		return colors[idx];
	};

	function handleClick() {
		if (win)
			return;

		// si on joue en ligne
		if (onMove) {
			onMove(line);
			return;
		}

		addColor(colors, setColors, player, setPlayer, board, setBoard, line, playerNumber, setPlayerNumber);
		playerWin(board, line, colors.length, playerNumber, setWin);
	}

	return (
		<div onClick={handleClick} className="flex flex-col gap-4">
            <Circle color={showColor(5)}/>
            <Circle color={showColor(4)}/>
            <Circle color={showColor(3)}/>
            <Circle color={showColor(2)}/>
            <Circle color={showColor(1)}/>
            <Circle color={showColor(0)}/>
		</div>
	)
}