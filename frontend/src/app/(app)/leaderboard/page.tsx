'use client'
import { useTheme } from "@/src/context/ThemeContext";
import VideoBackground from "@/src/components/VideoBackground";
import React from "react";
import Leader from "@/src/components/Leader";

export default function Leaderboard () {
	const { theme } = useTheme();

	return (
		<div className="h-full min-h-[55vh] w-[80vh] [@media(width<=500px)]:w-[55vh]
		flex flex-col border border-black rounded-4xl overflow-hidden">
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`}/>
				<div className="overflow-y-auto h-[55vh] flex flex-col">
					<div className="flex text-center items-center w-full text-gray-600 py-2 text-lg px-3">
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
					<Leader avatar={`/${theme}/profil/icons/avatar_1.png`}
						rank={1}
						name="Valyn"
						gamesWon={30}
						winrate={12}
						link="#"/>
					<Leader avatar={`/${theme}/profil/icons/avatar_1.png`}
						rank={2}
						name="Leaf"
						gamesWon={30}
						winrate={12}
						link="#"/>
					<Leader avatar={`/${theme}/profil/icons/avatar_1.png`}
						rank={3}
						name="Jawgemo"
						gamesWon={30}
						winrate={12}
						link="#"/>
					<Leader avatar={`/${theme}/profil/icons/avatar_1.png`}
						rank={4}
						name="Trent"
						gamesWon={30}
						winrate={12}
						link="#"/>
					<Leader avatar={`/${theme}/profil/icons/avatar_1.png`}
						rank={5}
						name="Babybay"
						gamesWon={30}
						winrate={12}
						link="#"/>
					<Leader avatar={`/${theme}/profil/icons/avatar_1.png`}
						rank={6}
						name="JoshRT"
						gamesWon={30}
						winrate={12}
						link="#"/>
					<Leader avatar={`/${theme}/profil/icons/avatar_1.png`}
						rank={7}
						name="JoshRT"
						gamesWon={30}
						winrate={12}
						link="#"/>
					<Leader avatar={`/${theme}/profil/icons/avatar_1.png`}
						rank={7}
						name="JoshRT"
						gamesWon={30}
						winrate={12}
						link="#"/>
					<Leader avatar={`/${theme}/profil/icons/avatar_1.png`}
						rank={8}
						name="JoshRT"
						gamesWon={30}
						winrate={12}
						link="#"/>
					<Leader avatar={`/${theme}/profil/icons/avatar_1.png`}
						rank={9}
						name="JoshRT"
						gamesWon={30}
						winrate={12}
						link="#"/>
					<Leader avatar={`/${theme}/profil/icons/avatar_1.png`}
						rank={10}
						name="JoshRT"
						gamesWon={30}
						winrate={12}
						link="#"/>
				</div>
		</div>
	)
}
