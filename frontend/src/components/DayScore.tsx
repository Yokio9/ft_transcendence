import MatchScore from "./MatchScore";

export default function DayScore({ variant = "light" }: { variant?: "dark" | "light" }) {
	const isDark = variant === "dark";
	return (
		<div className={`flex justify-between flex-col gap-3 p-3 border-t backdrop-blur-md ${
			isDark ? "border-white/20 bg-white/5" : "border-gray-300 bg-white/40"
		}`}>
			<div className={`flex justify-between flex-wrap gap-5 font-semibold ${isDark ? "text-white/70" : "text-gray-700"}`}>
				<p>4 février</p>
				<p>6 matches</p>
				<p>4V 2D</p>
				<p>66%</p>
			</div>
			<MatchScore result="win" playerAvatar="avatar_1.png" playerName="Player123"
				playerColor="bg-yellow-300" opponentColor="bg-red-600"
				opponentName="RandomPlayer" opponentAvatar="avatar_1.png" variant={variant} />
			<MatchScore result="loss" playerAvatar="avatar_1.png" playerName="Player123"
				playerColor="bg-yellow-300" opponentColor="bg-red-600"
				opponentName="RandomPlayer" opponentAvatar="avatar_1.png" variant={variant} />
			<MatchScore result="loss" playerAvatar="avatar_1.png" playerName="Player123"
				playerColor="bg-yellow-300" opponentColor="bg-red-600"
				opponentName="RandomPlayer" opponentAvatar="avatar_1.png" variant={variant} />
		</div>
	);
};