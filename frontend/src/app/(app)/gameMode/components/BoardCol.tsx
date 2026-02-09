'use client'
import Circle from "./Circle"
import { addColor } from "@/src/gameLogic/updateBoard";
import { Dispatch, SetStateAction } from "react"
import { PLAYER_TWO_NBR } from "../../../../definitions/game";
import { useAudio } from "@/src/context/AudioContext";

export default function BoardCol ({
	player,
	win,
	colors,
	setColors,
	index,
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
	const { playSound } = useAudio();

	function handleClick() {
		if (win)
			return;
		if (playerNumber === PLAYER_TWO_NBR && mode === 'ai')
			return;
		playSound('click');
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