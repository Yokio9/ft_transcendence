import { useState, useEffect } from "react";
import LifetimeScore from "./LifetimeScore";
import MatchScore from "./MatchScore";

type Game = {
	id: string;
	createdAt: string;
	player1: { id: string; username: string; avatarUrl: string };
	player2: { id: string; username: string; avatarUrl: string };
	winner: { id: string } | null;
};

export function Overview({ userId, variant = "light" }: { userId: string; variant?: "dark" | "light" }) {
	const [stats, setStats] = useState<any | null>(null);
	const [games, setGames] = useState<Game[] | null>(null);
	const [error, setError] = useState<string | null>(null);
	const isDark = variant === "dark";

	useEffect(() => {
		const fetchStatsAndGames = async () => {
			try {
				const token = localStorage.getItem("token");
				const headers: Record<string, string> = {};
				if (token) headers["Authorization"] = `Bearer ${token}`;

				const statsResponse = await fetch(`/api/stats/${userId}`, { headers });
				const statsData = await statsResponse.json();
				setStats(statsData);

				const gamesResponse = await fetch(`/api/games/user/${userId}`, { headers });
				const gamesData = await gamesResponse.json();
				if (Array.isArray(gamesData)) {
					setGames(gamesData);
					setError(null);
				} else if (gamesData && typeof gamesData === "object" && gamesData.error) {
					setGames([]);
					setError("Erreur lors de la récupération de l'historique. Veuillez réessayer.");
				} else {
					setGames([]);
					setError("Erreur lors de la récupération de l'historique.");
				}
			} catch (error) {
				setGames([]);
				setError("Erreur lors de la récupération de l'historique.");
			}
		};
		fetchStatsAndGames();
	}, [userId]);

	return (
		<div className={`border rounded-lg ${isDark ? "border-white/20" : "border-gray-300"}`}>
			<div className={`border-b px-4 py-3 ${isDark ? "border-white/20" : "border-gray-300"}`}>
				<p className={`text-2xl font-bold text-center ${isDark ? "text-white" : "text-gray-900"}`}>En ligne</p>
			</div>
			<div className={`overflow-y-auto h-[55vh] ${isDark ? "text-white" : "text-gray-900"}`}>
				{stats && <LifetimeScore stats={stats} variant={variant} />}
				{error && <div className="text-red-500 p-3">{error}</div>}
				{!error && (!games || games.length === 0) && <div className="text-gray-500 p-3">Aucune historique disponible.</div>}
				{!error && games?.length && games.map(game => (
					<div key={game.id} className="py-1">
						<MatchScore game={game} userId={userId} variant={variant} />
					</div>
				))}
			</div>
		</div>
	);
}