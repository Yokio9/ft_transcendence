'use client'
import Circle from "./Circle"
import { useEffect, useState } from "react";
import { addColor, playerWin } from "@/src/app/local/gameLogic";

export default function BoardCol ({
	player = '',
	setPlayer,
	board = [],
	setBoard,
	line = 0,
	playerNumber,
	setPlayerNumber
} : {
	player: string,
	setPlayer: React.Dispatch<React.SetStateAction<string>>,
	board: number[][],
	setBoard: React.Dispatch<React.SetStateAction<number[][]>>,
	line: number,
	playerNumber: number
	setPlayerNumber: React.Dispatch<React.SetStateAction<number>>
}) {

	const [colors, setColors] = useState<string[]>([]);
	const [win, setWin] = useState(0);

	useEffect(() => {
		if (win) {
			setTimeout(() => {
				alert(`Player ${win} won!`);
			}, 100);
		}
	}, [win])

	function handleClick() {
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