'use client'
import { useTheme } from "@/src/context/ThemeContext";
import VideoBackground from "@/src/components/VideoBackground";
import { Overview } from "@/src/components/Overview";
import { mockUser } from "@/mockData/mockUser";

export default function History () {
	const { theme } = useTheme();

	return (
		<div className="flex flex-col gap-10 justify-start
			[@media(width<=500px)]:gap-5 [@media(width<=500px)]:
		">
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`} />
			<div className="flex flex-col items-center font-semibold text-xl">
				<p>{mockUser.login}</p>
				<p>{mockUser.email}</p>
			</div>
			<div className="">
				<Overview />
			</div>
		</div>
	)
}
