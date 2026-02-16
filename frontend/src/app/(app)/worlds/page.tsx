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
		{ name: 'themes', label: 'Monde 1', video: '/themes/home/videos/background.mp4' },
		{ name: 'themes_2', label: 'Monde 2', video: '/themes_2/home/videos/background.mp4' },
		{ name: 'themes_3', label: 'Monde 3', video: '/themes_3/home/videos/background.mp4' },
	];

	return (
	<>
		<div>
			<VideoBackground src={`/${theme}/shop/videos/background.mp4`}/>
			<div className="flex flex-col items-center gap-y-6 absolute top-50 left-1/2 -translate-x-1/2">
				<h1 className="text-5xl font-bold text-black mb-1">Choisis ton nouveau monde</h1>
			</div>
		</div>
		<div className="flex flex-row flex-wrap justify-center gap-6 pt-5">
			{themes.map((t) => (
				<div
					key={t.name}
					onClick={() => handleThemeClick(t.name)}
					className="cursor-pointer relative w-[300px] h-[200px] rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300 group"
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
						<span className="text-white text-2xl font-bold drop-shadow-lg">{t.label}</span>
					</div>
				</div>
			))}
		</div>
	</>
	)
}