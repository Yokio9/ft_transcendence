'use client'
import BoardCol from "./BoardCol"
import { Dispatch, SetStateAction } from "react"
import { useEffect, useState } from "react";
import { updateBoard, aiAddColor } from "@/src/gameLogic/updateBoard";
import { aiMove } from "@/src/gameLogic/aiAlgorithm";
import { COL_COUNT, Difficulty, PLAYER_ONE_COLOR, ROW_COUNT } from "@/src/definitions/game";

type BoardProps = {
	mode: string
	level?: string
	theme: 'themes' | 'themes_2' | 'themes_3'
	player?: string
	setPlayer?: Dispatch<SetStateAction<string>>
	board?: number[][]
	setBoard?: Dispatch<SetStateAction<number[][]>>
	win?: number
	setWin?: Dispatch<SetStateAction<number>>
	playerNumber?: number
	setPlayerNumber?: Dispatch<SetStateAction<number>>
	onMove?: (col: number) => void
}

const themeBg = {
  themes: "/themes/home/images/board-background.jpg",
  themes_2: "/themes_2/home/images/board-background.jpg",
  themes_3: "/themes_3/home/images/board-background.jpg",
};

export default function Board ({
	mode,
	level= 'medium',
	theme = 'themes'
}: BoardProps) {

	const [player, setPlayer] = useState<string>(PLAYER_ONE_COLOR);
	const grid = Array.from({ length: ROW_COUNT }, () => Array(COL_COUNT).fill(0));
	const [board, setBoard] = useState(grid);
	const [playerNumber, setPlayerNumber] = useState(1);
	const [win, setWin] = useState(0);
	const [colors, setColors] = useState<string[][]>(Array.from({ length: COL_COUNT }, () => []));
	const [line, setLine] = useState(0);
	const [col, setCol] = useState(0);

	useEffect(() => {
		if (colors.every(column => column.length === 0))
			return;
		updateBoard(player, setPlayer, board, setBoard, col, line, playerNumber, setPlayerNumber, setWin);
	// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [colors])

	useEffect(() => {
		if (mode === 'ai' && playerNumber === 2 && win === 0)
		{
			setTimeout(() => {
				const move = aiMove(board, level as Difficulty);
				aiAddColor(player, colors, move.col, setColors, setLine, setCol)
			}, 500);
		}
	// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [playerNumber, win])

	useEffect(() => {
		if (win) {
			setTimeout(() => {
				alert(`Player ${win} won!`);
			}, 100);
		}
	}, [win])

	return (
		<div>
			<div
				className="flex gap-4 bg-sky-950 p-8 border-2 border-sky-800 rounded-4xl shadow-2xl"
				style={{
					backgroundImage: `url('${themeBg[theme]}')`,
					backgroundSize: 'cover',
					backgroundPosition: 'center',
					boxShadow: '0 30px 80px rgba(0, 0, 0, 0.9), 0 0 60px rgba(15, 118, 168, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.2), inset 0 -5px 20px rgba(0, 0, 0, 0.6)',
					transform: 'perspective(1200px) rotateX(2deg) translateZ(20px)'
				}}
			>
				{Array.from({ length: COL_COUNT }).map((_, i) => (
					<BoardCol
						key={i}
						index={i}
						win={win}
						player={player}
						playerNumber={playerNumber}
						colors={colors[i]}
						setColors={setColors}
						setCol={setCol}
						setLine={setLine}
						mode={mode}
					/>
				))}
			</div>
		</div>
	)
}