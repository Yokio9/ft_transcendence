'use client'
import { Dispatch, SetStateAction } from "react"
import BoardCol from "./BoardCol"

type BoardProps = {
	player: string
	setPlayer: Dispatch<SetStateAction<string>>
	board: number[][]
	setBoard: Dispatch<SetStateAction<number[][]>>
	win: number
	setWin: Dispatch<SetStateAction<number>>
	playerNumber: number
	setPlayerNumber: Dispatch<SetStateAction<number>>
}

export default function Board ({
	player,
	setPlayer,
	board,
	setBoard,
	win,
	setWin,
	playerNumber,
	setPlayerNumber
}: BoardProps) {

	return (
		<div
			className="flex gap-4 bg-sky-950 p-6 border rounded-4xl"
			style={{
				backgroundImage: "url('/shared/images/board-background.jpg')",
				backgroundSize: 'cover',
				backgroundPosition: 'center'
			}}
		>
			{Array.from({ length: 7 }).map((_, i) => (
				<BoardCol
					key={i}
					line={i}
					board={board}
					setBoard={setBoard}
					win={win}
					setWin={setWin}
					player={player}
					setPlayer={setPlayer}
					playerNumber={playerNumber}
					setPlayerNumber={setPlayerNumber}
				/>
			))}
		</div>
	)
}
