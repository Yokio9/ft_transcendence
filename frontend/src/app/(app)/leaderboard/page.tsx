'use client'
import { useTheme } from "@/src/context/ThemeContext";
import VideoBackground from "@/src/components/VideoBackground";
import React, { useEffect, useState } from "react";
import Leader from "@/src/components/Leader";
import { useStats, useAuth } from "@/src/hooks";

type LeaderboardEntry = {
	userId: string;
	username: string;
	avatar: string | null;
	wins: number;
};

export default function Leaderboard () {
	const { theme } = useTheme();
	const { user, loading } = useAuth();
	const { getLeaderboard } = useStats();
	const [leaders, setLeaders] = useState<LeaderboardEntry[]>([]);
	const [error, setError] = useState("");
	const isDark = theme !== 'themes';

	useEffect(() => {
		getLeaderboard()
			.then((data) => setLeaders(Array.isArray(data) ? data : []))
			.catch((err) => setError(err?.message || "Erreur chargement classement"));
	}, [getLeaderboard]);

	if (loading) return <p>Chargement...</p>;
	if (!user) return <p>Non connecté</p>;

	const cardClass = isDark
		? "backdrop-blur-md bg-black/40 border border-white/20"
		: "bg-cover bg-center border border-white/20";

	const headerTextClass = isDark
		? "text-white/70 font-bold"
		: "text-gray-700 font-bold drop-shadow-[0_0_3px_rgba(255,255,255,0.8)]";

	return (
		<>
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`}/>
			<div className={`h-full min-h-[55vh] w-full max-w-lg [@media(width<=500px)]:max-w-[55vh] flex flex-col rounded-3xl overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.3)] ${cardClass}`}
				style={!isDark ? { backgroundImage: "url('/themes/profil/images/background_profil.jpg')" } : undefined}>
				<div className="overflow-y-auto h-[55vh] flex flex-col gap-1 p-2">
					<div className={`flex text-center items-center w-full py-2 text-lg px-3 ${headerTextClass}`}>
						<div className="flex-1">
							Rank
						</div>
						<div className="flex-1 text-start">
							Avatar
						</div>
						<div className="flex-1">
							Name
						</div>
						<div className="flex-1">Victoires</div>
						<div className="flex-1 max-w-full">
							<div>Taux de</div>
							<div>victoire</div>
						</div>
					</div>
					{error && (
						<p className={`px-3 py-2 text-sm ${isDark ? "text-red-300" : "text-red-600"}`}>{error}</p>
					)}
					{leaders.map((entry, index) => (
						<Leader
							key={entry.userId}
							avatar={entry.avatar || `/${theme}/profil/icons/avatar_1.png`}
							rank={index + 1}
							name={entry.username}
							gamesWon={entry.wins}
							winrate={0}
							link={`/profil/${entry.username}`}
							variant={isDark ? "dark" : "light"}
						/>
					))}
				</div>
			</div>
		</>
	)
}
