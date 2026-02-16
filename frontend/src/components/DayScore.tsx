import MatchScore from "./MatchScore";
export default function DayScore() {
	return (
		<div className="flex justify-between flex-col gap-3 p-3 border-t border-gray-300 bg-white/40 backdrop-blur-md">
			<div className="flex justify-between flex-wrap gap-5 text-gray-700 font-semibold">
				<p>4 février</p>
				<p>6 matches</p>
				<p>4V 2D</p>
				<p>66%</p>
			</div>
			<MatchScore
				result="win"
				playerAvatar="avatar_1.png"
				playerName="Player123"
				playerColor="bg-yellow-300"
				opponentColor="bg-red-600"
				opponentName="RandomPlayer"
				opponentAvatar="avatar_1.png" />
			<MatchScore
				result="loss"
				playerAvatar="avatar_1.png"
				playerName="Player123"
				playerColor="bg-yellow-300"
				opponentColor="bg-red-600"
				opponentName="RandomPlayer"
				opponentAvatar="avatar_1.png" />
			<MatchScore
				result="loss"
				playerAvatar="avatar_1.png"
				playerName="Player123"
				playerColor="bg-yellow-300"
				opponentColor="bg-red-600"
				opponentName="RandomPlayer"
				opponentAvatar="avatar_1.png" />
		</div>
	);
};