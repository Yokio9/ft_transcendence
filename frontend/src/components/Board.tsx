'use client'
import { Dispatch, SetStateAction } from "react"
import BoardCol from "./BoardCol"

type BoardProps = {
	player: string
	setPlayer: Dispatch<SetStateAction<string>>
	board: number[][]
	setBoard: Dispatch<SetStateAction<number[][]>>
	col: number
	setCol: Dispatch<SetStateAction<number>>
	setLine: Dispatch<SetStateAction<number>>
	win: number
	setWin: Dispatch<SetStateAction<number>>
	playerNumber: number
	setPlayerNumber: Dispatch<SetStateAction<number>>
	colors: string[][]
	setColors: Dispatch<SetStateAction<string[][]>>
	theme: 'themes' | 'themes_2' | 'themes_3'
}

const themeBg = {
  themes: "/themes/home/images/board-background.jpg",
  themes_2: "/themes_2/home/images/board-background.jpg",
  themes_3: "/themes_3/home/images/board-background.jpg",
};

export default function Board ({
	player,
	setPlayer,
	board,
	setBoard,
	win,
	setWin,
	playerNumber,
	setPlayerNumber,
	colors,
	setColors,
	setLine,
	col,
	setCol,
	theme = 'themes'
}: BoardProps) {

	return (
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
			{Array.from({ length: 7 }).map((_, i) => (
				<BoardCol
					key={i}
					index={i}
					board={board}
					setBoard={setBoard}
					win={win}
					setWin={setWin}
					player={player}
					setPlayer={setPlayer}
					playerNumber={playerNumber}
					setPlayerNumber={setPlayerNumber}
					colors={colors[i]}
					setColors={setColors}
					col={col}
					setCol={setCol}
					setLine={setLine}
				/>
			))}
		</div>
	)
}
