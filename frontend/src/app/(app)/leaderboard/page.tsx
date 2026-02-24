'use client'
import { useTheme } from "@/src/context/ThemeContext";
import VideoBackground from "@/src/components/VideoBackground";
import React from "react";
import Leader from "@/src/components/Leader";

export default function Leaderboard () {
	const { theme } = useTheme();
	const isDark = theme !== 'themes';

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
					<Leader avatar={`/${theme}/profil/icons/avatar_1.png`}
						rank={1} name="Valyn" gamesWon={30} winrate={12} link="#" variant={isDark ? "dark" : "light"} />
					<Leader avatar={`/${theme}/profil/icons/avatar_1.png`}
						rank={2} name="Leaf" gamesWon={30} winrate={12} link="#" variant={isDark ? "dark" : "light"} />
					<Leader avatar={`/${theme}/profil/icons/avatar_1.png`}
						rank={3} name="Jawgemo" gamesWon={30} winrate={12} link="#" variant={isDark ? "dark" : "light"} />
					<Leader avatar={`/${theme}/profil/icons/avatar_1.png`}
						rank={4} name="Trent" gamesWon={30} winrate={12} link="#" variant={isDark ? "dark" : "light"} />
					<Leader avatar={`/${theme}/profil/icons/avatar_1.png`}
						rank={5} name="Babybay" gamesWon={30} winrate={12} link="#" variant={isDark ? "dark" : "light"} />
					<Leader avatar={`/${theme}/profil/icons/avatar_1.png`}
						rank={6} name="JoshRT" gamesWon={30} winrate={12} link="#" variant={isDark ? "dark" : "light"} />
					<Leader avatar={`/${theme}/profil/icons/avatar_1.png`}
						rank={7} name="JoshRT" gamesWon={30} winrate={12} link="#" variant={isDark ? "dark" : "light"} />
					<Leader avatar={`/${theme}/profil/icons/avatar_1.png`}
						rank={7} name="JoshRT" gamesWon={30} winrate={12} link="#" variant={isDark ? "dark" : "light"} />
					<Leader avatar={`/${theme}/profil/icons/avatar_1.png`}
						rank={8} name="JoshRT" gamesWon={30} winrate={12} link="#" variant={isDark ? "dark" : "light"} />
					<Leader avatar={`/${theme}/profil/icons/avatar_1.png`}
						rank={9} name="JoshRT" gamesWon={30} winrate={12} link="#" variant={isDark ? "dark" : "light"} />
					<Leader avatar={`/${theme}/profil/icons/avatar_1.png`}
						rank={10} name="JoshRT" gamesWon={30} winrate={12} link="#" variant={isDark ? "dark" : "light"} />
				</div>
			</div>
		</>
	)
}
