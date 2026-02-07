'use client'
import { useTheme } from "@/src/context/ThemeContext";
import VideoBackground from "@/src/components/VideoBackground";
import { Overview } from "@/src/components/Overview";

export default function Profil () {
	const { theme } = useTheme();

	return (
		<div className="flex flex-col gap-10 justify-start
			[@media(width<=500px)]:gap-5 [@media(width<=500px)]:
		">
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`} />
			<div className="flex flex-col items-center font-semibold text-xl">
				<p>Player123</p>
				<p>player123@example.com</p>
			</div>
			<div className="">
				<Overview />
			</div>
		</div>
	)
}
