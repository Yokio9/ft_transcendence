import Image from "next/image";
import { useTheme } from "@/src/context/ThemeContext";
import Circle from "../app/(app)/gameMode/components/Circle";
import { gameDefinitions } from "../definitions/game";

type Game = {
	id: string;
	createdAt: string;
	player1: { id: string; username: string; avatarUrl: string };
	player2: { id: string; username: string; avatarUrl: string };
	winner: { id: string } | null;
};

export default function MatchScore({
	game,
	userId,
	variant = "light",
}: {
	game: Game;
	userId: string;
	variant?: "dark" | "light";
}) {
	const { theme } = useTheme();
	const isPlayer1 = game.player1.id === userId;
	const player = isPlayer1 ? game.player1 : game.player2;
	const opponent = isPlayer1 ? game.player2 : game.player1;
	const result = game.winner?.id === userId ? "win" : "loss";
	const playerColor = isPlayer1
		? gameDefinitions.PLAYER_ONE_COLOR
		: gameDefinitions.PLAYER_TWO_COLOR;
	const opponentColor = isPlayer1
		? gameDefinitions.PLAYER_TWO_COLOR
		: gameDefinitions.PLAYER_ONE_COLOR;
	const isDark = variant === "dark";
	const resultColor = result === 'win' ? 'bg-green-400' : 'bg-red-500';

/* 	console.log("[MatchScore] player", player);
	console.log("[MatchScore] opponent", opponent);
	console.log("[MatchScore] result", result);
	console.log("[MatchScore] playerColor", playerColor);
	console.log("[MatchScore] opponentColor", opponentColor); */

	return (
		<div className="flex border rounded-lg overflow-x-hidden border-transparent">
			<div className={`w-2 ${resultColor}`}></div>
			<div className={`flex flex-1 items-center p-3 backdrop-blur-md ${isDark ? "bg-white/10" : "bg-white/60"}`}>
				<div className="flex items-center gap-2 flex-1 justify-center">
					<Image
						src={player.avatarUrl}
						alt="Profil"
						width={32}
						height={32}
						className="rounded-full object-cover w-8 h-8 shrink-0"
					/>
					<p className={`min-w-0 text-right ${isDark ? "text-white" : ""}`}>
						{player.username}
					</p>
				</div>
				<div className="flex items-center gap-2 mx-3 shrink-0">
					<Circle
						color={playerColor}
						size="h-10 w-10 [@media(width<=500px)]:h-5 [@media(width<=500px)]:w-5"
						flat
					/>
					<p className={`font-bold w-8 text-center ${isDark ? "text-white/60" : "text-gray-700"}`}>
						VS
					</p>
					<Circle
						color={opponentColor}
						size="h-10 w-10 [@media(width<=500px)]:h-5 [@media(width<=500px)]:w-5"
						flat
					/>
				</div>
				<div className="flex items-center gap-2 flex-1 justify-center">
					<p className={`min-w-0 ${isDark ? "text-white" : ""}`}>
						{opponent.username}
					</p>
					<Image
						src={opponent.avatarUrl}
						alt="Profil"
						width={32}
						height={32}
						className="rounded-full object-cover w-8 h-8 shrink-0"
					/>
				</div>
			</div>
		</div>
	);
}