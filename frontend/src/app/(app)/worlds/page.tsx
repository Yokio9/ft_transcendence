'use client'
import { useTheme } from "@/src/context/ThemeContext";
import { useAudio } from "@/src/context/AudioContext";
import { useRouter } from "next/navigation";
import VideoBackground from "@/src/components/VideoBackground";

export default function Shop () {
	const { theme, setTheme } = useTheme();
	const { playMusic } = useAudio();
	const router = useRouter();

	const handleThemeClick = (themeName: string) => {
		setTheme(themeName as any);
		playMusic('home', themeName);
		router.push('/gameMode');
	};

	const themes = [
		{ name: 'themes', label: 'Dino-World', video: '/themes/home/videos/background.mp4' },
		{ name: 'themes_2', label: 'Futur-World', video: '/themes_2/home/videos/background.mp4' },
		{ name: 'themes_3', label: 'Pixel-World', video: '/themes_3/home/videos/background.mp4' },
	];

	return (
	<>
		<VideoBackground src={`/${theme}/shop/videos/background.mp4`}/>
		<div className="flex flex-col items-center justify-center gap-8 h-[80vh] px-4">
			<div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl px-6 py-4 shadow-lg text-center">
				<h1 className={`text-xl sm:text-2xl md:text-3xl font-bold drop-shadow-md ${theme === 'themes_2' ? 'text-white' : 'text-black'}`}>
					Explore un nouveau monde !
				</h1>
			</div>
			<div className="flex flex-row flex-wrap justify-center gap-6">
				{themes.map((t) => (
					<div
						key={t.name}
						onClick={() => handleThemeClick(t.name)}
						className="cursor-pointer relative w-[250px] sm:w-[300px] h-[170px] sm:h-[200px] rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300 group"
					>
						<video
							src={t.video}
							autoPlay
							loop
							muted
							playsInline
							className="w-full h-full object-cover"
						/>
						<div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-300 flex items-center justify-center">
							<span className="text-white text-base sm:text-lg font-bold drop-shadow-lg tracking-wider uppercase backdrop-blur-sm bg-white/10 px-4 py-1 rounded-lg border border-white/20">
								{t.label}
							</span>
						</div>
					</div>
				))}
			</div>
		</div>
	</>
	)
}