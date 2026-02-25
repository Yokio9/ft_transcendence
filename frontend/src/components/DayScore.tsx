import MatchScore from "./MatchScore";
import { gameDefinitions } from "../definitions/game";

type Game = {
	id: string;
	createdAt: string;
	player1: { id: string; username: string; avatarUrl: string };
	player2: { id: string; username: string; avatarUrl: string };
	winner: { id: string } | null;
};

export default function DayScore({
	game,
	userId,
	variant = "light",
}: {
	game: Game;
	userId: string;
	variant?: "dark" | "light";
}) {
	const isPlayer1 = game.player1.id === userId;

	const player = isPlayer1 ? game.player1 : game.player2;
	const opponent = isPlayer1 ? game.player2 : game.player1;

	const result =
		game.winner?.id === userId ? "win" : "loss";

  const playerColor = isPlayer1
    ? gameDefinitions.PLAYER_ONE_COLOR
    : gameDefinitions.PLAYER_TWO_COLOR;

  const opponentColor = isPlayer1
    ? gameDefinitions.PLAYER_TWO_COLOR
    : gameDefinitions.PLAYER_ONE_COLOR;

	return (
		<MatchScore
      result={result}
      playerAvatar={player.avatarUrl}
      playerName={player.username}
      playerColor={playerColor}
      opponentAvatar={opponent.avatarUrl}
      opponentName={opponent.username}
      opponentColor={opponentColor}
      variant={variant}
    />
	);
};