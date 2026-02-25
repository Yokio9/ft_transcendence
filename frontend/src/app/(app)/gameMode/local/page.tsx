'use client'
import { useTheme } from "@/src/context/ThemeContext";
import Board from "../components/Board";
import VideoBackground from "../../../../components/VideoBackground";
import { useCallback, useEffect, useState } from "react";

export default function Local () {
	const [gameId, setGameId] = useState(0);
	const { theme } = useTheme();
	const [chronoEnabled, setChronoEnabled] = useState(false);
	const [turnDuration, setTurnDuration] = useState(10);
	const [remainingTime, setRemainingTime] = useState(10);
	const [currentPlayer, setCurrentPlayer] = useState(1);
	const [hasStarted, setHasStarted] = useState(false);
	const [gameOver, setGameOver] = useState(false);
	const [timeoutLoser, setTimeoutLoser] = useState<number | null>(null);

	useEffect(() => {
		setRemainingTime(turnDuration);
	}, [turnDuration, gameId]);

	useEffect(() => {
		setHasStarted(false);
		setGameOver(false);
		setTimeoutLoser(null);
		setCurrentPlayer(1);
		setRemainingTime(turnDuration);
	}, [gameId, turnDuration]);

	useEffect(() => {
		if (!chronoEnabled || gameOver || !hasStarted) return;

		const interval = setInterval(() => {
			setRemainingTime((prev) => {
				if (prev <= 1) {
					setTimeoutLoser(currentPlayer);
					setGameOver(true);
					return 0;
				}
				return prev - 1;
			});
		}, 1000);

		return () => clearInterval(interval);
	}, [chronoEnabled, gameOver, currentPlayer, hasStarted]);

	const handleTurnChange = useCallback((playerNumber: number) => {
		if (gameOver) return;
		setCurrentPlayer(playerNumber);
		if (chronoEnabled) setRemainingTime(turnDuration);
	}, [gameOver, chronoEnabled, turnDuration]);

	const handleFirstMove = useCallback(() => {
		setHasStarted(true);
	}, []);

	const handleGameEnd = useCallback(() => {
		setGameOver(true);
	}, []);

	const handleRestart = () => {
		setTimeoutLoser(null);
		setGameOver(false);
		setCurrentPlayer(1);
		setRemainingTime(turnDuration);
		setGameId((prev) => prev + 1);
	};

	return (
		<>
			<VideoBackground src={`/${theme}/local/videos/background.mp4`} />
			<div className="flex flex-col flex-wrap items-center content-center mx-10 justify-center h-[80vh] [@media(width<=500px)]:h-[55vh] gap-4">
				{!hasStarted && (
					<div className="flex flex-wrap items-center justify-center gap-3 rounded-xl border border-white/30 bg-black/35 px-4 py-3 text-white">
						<button
							type="button"
							onClick={() => {
								setChronoEnabled((prev) => !prev);
								setRemainingTime(turnDuration);
							}}
							className="flex items-center gap-3 rounded-full px-3 py-2 text-sm font-semibold transition hover:opacity-90"
						>
							<span>Activer le mode chrono</span>
							<span
								className={`relative h-6 w-12 rounded-full border transition ${
									chronoEnabled ? "border-emerald-400 bg-emerald-500/30" : "border-white/40 bg-white/20"
								}`}
							>
								<span
									className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${
										chronoEnabled ? "left-6" : "left-1"
									}`}
								/>
							</span>
						</button>
						<select
							className="rounded-md bg-black/50 px-2 py-1 text-sm disabled:opacity-60"
							value={turnDuration}
							onChange={(e) => setTurnDuration(Number(e.target.value))}
							disabled={!chronoEnabled}
						>
							<option value={10}>10s / tour</option>
							<option value={5}>5s / tour</option>
							<option value={3}>3s / tour</option>
						</select>
						<span className="text-sm">
							Choisissez le temps par tour avant le 1er coup
						</span>
					</div>
				)}

				<div className="relative flex items-center justify-center">
					<div className="relative">
					{timeoutLoser !== null && (
						<div className="absolute inset-0 z-20 flex items-center justify-center rounded-2xl bg-black/70 p-4">
							<div className="rounded-xl bg-zinc-900 px-6 py-5 text-center text-white shadow-2xl">
								<p className="mb-2 text-lg font-bold">Temps ecoule !</p>
								<p className="mb-4">
									Joueur {timeoutLoser} perd la partie au chrono.
								</p>
								<button
									type="button"
									onClick={handleRestart}
									className="rounded-md bg-yellow-500 px-4 py-2 font-semibold text-black hover:bg-yellow-400"
								>
									Rejouer
								</button>
							</div>
						</div>
					)}
						<Board
							key={gameId}
							mode="local"
							theme={theme as 'themes' | 'themes_2' | 'themes_3'}
							setGameId={setGameId}
							onTurnChange={handleTurnChange}
							onGameEnd={handleGameEnd}
							onFirstMove={handleFirstMove}
						/>
					</div>

					{chronoEnabled && hasStarted && (
						<div className="absolute left-[-3.8rem] top-[-2.7rem] z-10 flex w-20 flex-col items-center rounded-xl border border-white/30 bg-black/60 px-2 py-3 text-white shadow-xl sm:left-[-4.8rem] sm:top-[-3.2rem] sm:w-24 md:left-[-6.2rem] md:top-[-3.8rem] md:w-28">
							<p className="text-[10px] uppercase tracking-wide text-white/70 sm:text-xs">Joueur 1</p>
							<p className={`font-black tabular-nums ${
								currentPlayer === 1 && remainingTime <= 2
									? "text-red-300 text-5xl sm:text-6xl animate-pulse"
									: "text-red-500 text-3xl sm:text-4xl"
							}`}>
								{currentPlayer === 1 ? `${remainingTime}s` : `${turnDuration}s`}
							</p>
						</div>
					)}

					{chronoEnabled && hasStarted && (
						<div className="absolute right-[-3.8rem] top-[-2.7rem] z-10 flex w-20 flex-col items-center rounded-xl border border-white/30 bg-black/60 px-2 py-3 text-white shadow-xl sm:right-[-4.8rem] sm:top-[-3.2rem] sm:w-24 md:right-[-6.2rem] md:top-[-3.8rem] md:w-28">
							<p className="text-xs uppercase tracking-wide text-white/70">Joueur 2</p>
							<p className={`font-black tabular-nums ${
								currentPlayer === 2 && remainingTime <= 2
									? "text-yellow-300 text-5xl sm:text-6xl animate-pulse"
									: "text-yellow-400 text-3xl sm:text-4xl"
							}`}>
								{currentPlayer === 2 ? `${remainingTime}s` : `${turnDuration}s`}
							</p>
						</div>
					)}
				</div>
			</div>
		</>
	)
}