'use client'
import Circle from "./Circle"
import { playerWin, aiGameplay, localGameplay } from "../app/gameLogic";
import { useState } from "react";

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
	mode,
} : {
	player: string,
	setPlayer: React.Dispatch<React.SetStateAction<string>>,
	board: number[][],
	setBoard: React.Dispatch<React.SetStateAction<number[][]>>,
	win: number,
	setWin: React.Dispatch<React.SetStateAction<number>>,
	line: number,
	playerNumber: number,
	setPlayerNumber: React.Dispatch<React.SetStateAction<number>>,
	aiTurn: boolean,
	setAiTurn: React.Dispatch<React.SetStateAction<boolean>>,
	mode: string
}) {

	const [colors, setColors] = useState<string[]>([]);
	function handleClick() {
		debugger;
		if (win)
			return;
		localGameplay(colors, setColors, player, setPlayer, board, setBoard, line, playerNumber, setPlayerNumber, mode);
		playerWin(board, line, colors.length, playerNumber, setWin);
	}

	return (
		<div onClick={handleClick} className="flex flex-col gap-4">
			<Circle color={colors[5]}/>
			<Circle color={colors[4]}/>
			<Circle color={colors[3]}/>
			<Circle color={colors[2]}/>
			<Circle color={colors[1]}/>
			<Circle color={colors[0]}/>
		</div>
	)
}