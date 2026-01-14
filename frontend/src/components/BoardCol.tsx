'use client'
import Circle from "./Circle"
import { addColor, playerWin } from "@/src/app/local/gameLogic";
import { Dispatch, SetStateAction } from "react"

export default function BoardCol ({
	player = '',
	setPlayer,
	board = [],
	setBoard,
	win,
	setWin,
	colors,
	setColors,
	line = 0,
	playerNumber,
	setPlayerNumber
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
	colors: string[],
	setColors: Dispatch<SetStateAction<string[][]>>,
}) {

	function handleClick() {
		if (win)
			return;
		addColor(colors, setColors, player, setPlayer, board, setBoard, line, playerNumber, setPlayerNumber);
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