'use client'
import Circle from "./Circle"
import { addColor } from "@/src/app/local/gameLogic";
import { Dispatch, SetStateAction } from "react"

export default function BoardCol ({
	player = '',
	win,
	colors,
	setColors,
	index = 0,
	playerNumber,
	setLine,
	setCol,
	mode
} : {
	player: string,
	win: number,
	index: number,
	playerNumber: number
	colors: string[],
	setColors: Dispatch<SetStateAction<string[][]>>,
	setCol: Dispatch<SetStateAction<number>>
	setLine: Dispatch<SetStateAction<number>>,
	mode: string
}) {

	function handleClick() {
		if (win)
			return;
		if (playerNumber === 2 && mode === 'ai')
			return;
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