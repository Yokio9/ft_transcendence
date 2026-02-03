import MatchScore from "./MatchScore";
export default function DayScore() {
	return (
		<div className="flex justify-between flex-col gap-3 bg-neutral-600 p-3">
			<div className="flex justify-between">
			<div className="flex gap-2">
				<p>4 février</p>
				<p>|</p>
				<p>6 matches</p>
			</div>
			<div className="flex gap-2">
				<p>4W 2L</p>
				<p>|</p>
				<p>Win rate : 66%</p>
			</div>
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