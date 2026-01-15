'use client'
import Circle from "./Circle"
import { addColor, playerWin } from "@/src/app/local/gameLogic";
import { debug } from "console";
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
	index = 0,
	playerNumber,
	setPlayerNumber,
	setLine,
	col,
	setCol
} : {
	player: string,
	setPlayer: React.Dispatch<React.SetStateAction<string>>,
	board: number[][],
	setBoard: React.Dispatch<React.SetStateAction<number[][]>>,
	win: number,
	setWin: React.Dispatch<React.SetStateAction<number>>,
	index: number,
	playerNumber: number
	setPlayerNumber: React.Dispatch<React.SetStateAction<number>>
	colors: string[],
	setColors: Dispatch<SetStateAction<string[][]>>,
	col: number
	setCol: Dispatch<SetStateAction<number>>
	setLine: Dispatch<SetStateAction<number>>
}) {

	function handleClick() {
		if (win || playerNumber !== 1)
			return;
		debugger;
		addColor(player, index, colors, setColors, setLine, setCol);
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