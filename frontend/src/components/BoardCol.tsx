'use client'
import { useState } from "react";
import Circle from "./Circle"
import { addColor } from "@/src/app/local/gameLogic";

export default function BoardCol ({
	player = '',
	setPlayer,
	board = [],
	setBoard,
	line = 0
} : {
	player?: string,
	setPlayer?: React.Dispatch<React.SetStateAction<string>>,
	board?: number[][],
	setBoard?: React.Dispatch<React.SetStateAction<number[][]>>,
	line?: number
}) {
	const [colors, setColors] = useState<string[]>([]);

	function handleClick() {
		addColor(colors, setColors, player, setPlayer, board, setBoard, line);
	}

	return (
		<div onClick={handleClick} className="flex flex-col gap-4">
			<Circle color={colors[5] ?? ''}/>
			<Circle color={colors[4] ?? ''}/>
			<Circle color={colors[3] ?? ''}/>
			<Circle color={colors[2] ?? ''}/>
			<Circle color={colors[1] ?? ''}/>
			<Circle color={colors[0] ?? ''}/>
		</div>
	)
}