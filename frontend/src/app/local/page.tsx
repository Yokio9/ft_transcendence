'use client'
import { useEffect, useState } from "react";
import Board from "../../components/Board";
import VideoBackground from "../../components/VideoBackground";

export default function Local () {
	const [player, setPlayer] = useState('bg-red-600');
	const grid = Array.from({ length: 6 }, () => Array(7).fill(0));
	const [board, setBoard] = useState(grid);
	const [playerNumber, setPlayerNumber] = useState(1);
	const [win, setWin] = useState(0);
	const [colors, setColors] = useState<string[][]>(Array.from({ length: 7 }, () => []));


	useEffect(() => {
		;
	})

	useEffect(() => {
		if (win) {
			setTimeout(() => {
				alert(`Player ${win} won!`);
			}, 100);
		}
	}, [win])

	return (
		<>
			<VideoBackground src="/themes/local/videos/background.mp4" />
			<Board
				player={player}
				setPlayer={setPlayer}
				colors={colors}
				setColors={setColors}
				board={board}
				setBoard={setBoard}
				win={win}
				setWin={setWin}
				playerNumber={playerNumber}
				setPlayerNumber={setPlayerNumber}
				theme="themes"
			/>
		</>
	)
}