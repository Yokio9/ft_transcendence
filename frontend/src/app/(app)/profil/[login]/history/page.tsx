'use client'
import { useTheme } from "@/src/context/ThemeContext";
import VideoBackground from "@/src/components/VideoBackground";
import { Overview } from "@/src/components/Overview";
import { mockUser } from "@/mockData/mockUser";

export default function History () {
	const { theme } = useTheme();

	return (
		<div className="flex flex-col gap-6 justify-start m-5 w-[80vh] border border-white/20 rounded-4xl p-5 md:p-12 bg-cover bg-center shadow-[0_4px_30px_rgba(0,0,0,0.3)]
			[@media(width<=500px)]:gap-5"
			style={{ backgroundImage: "url('/themes/profil/images/background_profil.jpg')" }}>
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`} />
			<div className="flex flex-col items-center font-bold text-xl text-gray-900 drop-shadow-[0_0_3px_rgba(255,255,255,0.8)]">
				<p>{mockUser.login}</p>
				<p className="text-gray-600">{mockUser.email}</p>
			</div>
			<div>
				<Overview />
			</div>
		</div>
	)
}
