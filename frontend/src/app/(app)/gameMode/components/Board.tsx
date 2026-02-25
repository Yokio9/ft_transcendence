import BoardCol from "./BoardCol"
import { useEffect, useState } from "react";
import { updateBoard, aiAddColor } from "@/src/gameLogic/updateBoard";
import { aiMove } from "@/src/gameLogic/aiAlgorithm";
import { COL_COUNT, Difficulty, PLAYER_ONE_COLOR, ROW_COUNT } from "@/src/definitions/game";
import WinningModal from "./WinningModal";
import { Dispatch, SetStateAction } from "react";
import { useAudio } from "@/src/context/AudioContext";

type BoardProps = {
	mode: string,
	level?: string,
	theme: 'themes' | 'themes_2' | 'themes_3',
	setGameId: Dispatch<SetStateAction<number>>,
	onTurnChange?: (playerNumber: number) => void,
	onGameEnd?: (winner: number) => void,
	onFirstMove?: () => void
}

const themeBg = {
  themes: "/themes/home/images/board-background.jpg",
  themes_2: "/themes_2/home/images/board-background.jpg",
  themes_3: "/themes_3/home/images/board-background.jpg",
};

export default function Board ({
	mode,
	level= 'medium',
	theme = 'themes',
	setGameId,
	onTurnChange,
	onGameEnd,
	onFirstMove
}: BoardProps) {
	const { playSound } = useAudio();

	const [player, setPlayer] = useState<string>(PLAYER_ONE_COLOR);
	const grid = Array.from({ length: ROW_COUNT }, () => Array(COL_COUNT).fill(0));
	const [board, setBoard] = useState(grid);
	const [playerNumber, setPlayerNumber] = useState(1);
	const [win, setWin] = useState(0);
	const [colors, setColors] = useState<string[][]>(Array.from({ length: COL_COUNT }, () => []));
	const [line, setLine] = useState(0);
	const [col, setCol] = useState(0);
	const [modal, setModal] = useState(false);
	const [firstMoveSent, setFirstMoveSent] = useState(false);

	useEffect(() => {
		playSound('start');
	}, [playSound]);

	useEffect(() => {
		if (colors.every(column => column.length === 0))
			return;
		if (!firstMoveSent) {
			onFirstMove?.();
			setFirstMoveSent(true);
		}
		updateBoard(player, setPlayer, board, setBoard, col, line, playerNumber, setPlayerNumber, setWin, colors);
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
		onTurnChange?.(playerNumber);
	}, [playerNumber, onTurnChange]);

	useEffect(() => {
		if (win) onGameEnd?.(win);
	}, [win, onGameEnd]);

	useEffect(() => {
		if (win) {
			// Mode local/IA : win = 1 (joueur) = victoire, win = 2 (IA) = défaite, win = 3 = égalité
			if (mode === 'local' || mode === 'ai') {
				if (win === 1) {
					playSound('win');
				} else {
					playSound('lose');
				}
			} else {
				playSound('win');
			}
			setTimeout(() => {
				setModal(true);
			}, 100);
		}
	}, [win, playSound, mode])

	return (
		<div>
			<WinningModal
				open={modal}
				setOpen={setModal}
				setGameId={setGameId}
				playerNumber={playerNumber}
				winner={win}
				mode={mode}
			/>
			<div
				className="flex gap-4 bg-yellow-600 p-8 border-2  rounded-4xl shadow-2xl"
				style={{
					backgroundImage: `url('${themeBg[theme]}')`,
					backgroundSize: 'cover',
					backgroundPosition: 'center',
					boxShadow: '0 30px 80px rgba(0, 0, 0, 0.5), 0 0 60px rgba(250, 204, 21, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.3), inset 0 -5px 20px rgba(0, 0, 0, 0.4)',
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
