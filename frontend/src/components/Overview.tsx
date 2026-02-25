import { useState, useEffect } from "react";
import {
	Tabs,
	TabsHeader,
	TabsBody,
	Tab,
	TabPanel,
} from "@material-tailwind/react";
import LifetimeScore from "./LifetimeScore";
import DayScore from "./DayScore";

type Game = {
	id: string;
	createdAt: string;
	player1: { id: string; username: string; avatarUrl: string };
	player2: { id: string; username: string; avatarUrl: string };
	winner: { id: string } | null;
};

export function Overview({ userId, variant = "light" }: { userId: string; variant?: "dark" | "light" }) {
	const [activeTab, setActiveTab] = useState("online");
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
				console.log("[Stats]:", statsData);

				const gamesResponse = await fetch(`/api/games/user/${userId}`, { headers });
				const gamesData = await gamesResponse.json();

				if (Array.isArray(gamesData)) {
					console.log("[Games]:", gamesData);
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

	const renderHistory = (
		<div className={`overflow-y-auto h-[55vh] ${isDark ? "text-white" : "text-gray-900"}`}>
			{stats && <LifetimeScore stats={stats} variant={variant} />}
			{error && <div className="text-red-500 p-3">{error}</div>}
			{!error && (!games || games.length === 0) && <div className="text-gray-500 p-3">Aucune historique disponible.</div>}
			{!error && games?.length && games.map(game => (
				<DayScore key={game.id} game={game} userId={userId} variant={variant} />
			))}
		</div>
	);

	const tabs = ["online", "tournament"];

	return (
		<Tabs value={activeTab} className={`border rounded-lg ${isDark ? "border-white/20" : "border-gray-300"}`}>
			<TabsHeader
				className={`rounded-none border-b bg-transparent p-0 ${isDark ? "border-white/20" : "border-gray-300"}`}
				indicatorProps={{ className: `bg-transparent border-b-2 shadow-none rounded-none ${isDark ? "border-white" : "border-gray-900"}` }}
			>
				{tabs.map(value => (
					<Tab
						key={value}
						value={value}
						onClick={() => setActiveTab(value)}
						className={`text-2xl py-3 ${activeTab === value ? (isDark ? "text-white font-bold" : "text-gray-900 font-bold") : (isDark ? "text-white/40" : "text-gray-400")}`}
					>
						{value === "online" ? "En ligne" : "Tournois"}
					</Tab>
				))}
			</TabsHeader>
			<TabsBody>
				{tabs.map(value => (
					<TabPanel key={value} value={value}>
						{renderHistory}
					</TabPanel>
				))}
			</TabsBody>
		</Tabs>
	);
}