'use client'
import { useEffect, useState } from "react";
import BoardCol from "@/src/components/BoardCol";

export default function Board ({mode}: {mode: string}) {
	const [player, setPlayer] = useState('bg-red-600');
	const grid = Array.from({ length: 6 }, () => Array(7).fill(0));
	const [board, setBoard] = useState(grid);
	const [playerNumber, setPlayerNumber] = useState(1);
	const [win, setWin] = useState(0);
	const [aiTurn, setAiTurn] = useState(false);

	useEffect(() => {
		if (win) {
			setTimeout(() => {
				alert(`Player ${win} won!`);
			}, 100);
		}
	}, [win])

	return (
		<div className="flex gap-4 bg-sky-950 p-6 border rounded-4xl">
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
					aiTurn={aiTurn}
					setAiTurn={setAiTurn}
					playerNumber={playerNumber}
					setPlayerNumber={setPlayerNumber}
					mode={mode}
				/>
			))}
		</div>
	)
}
