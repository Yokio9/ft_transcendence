'use client'
import { useTheme } from "@/src/context/ThemeContext";
import { useAuth } from "@/src/hooks";
import VideoBackground from "@/src/components/VideoBackground";
import { Overview } from "@/src/components/Overview";

export default function History () {
	const { theme } = useTheme();
	const { user, loading } = useAuth();
	const isDark = theme !== 'themes';

	if (loading) return <p>Chargement...</p>;
	if (!user) return <p>Non connecté</p>;

	const cardClass = isDark
		? "backdrop-blur-md bg-black/40 border border-white/20"
		: "bg-cover bg-center border border-white/20";

	return (
		<>
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`} />
			<div className={`flex flex-col gap-6 justify-start m-5 w-full max-w-lg rounded-3xl p-5 md:p-12 shadow-[0_4px_30px_rgba(0,0,0,0.3)] [@media(width<=500px)]:gap-5 ${cardClass}`}
				style={!isDark ? { backgroundImage: "url('/themes/profil/images/background_profil.jpg')" } : undefined}>
				<div className={`flex flex-col items-center font-bold text-xl ${isDark ? "text-white" : "text-gray-900 drop-shadow-[0_0_3px_rgba(255,255,255,0.8)]"}`}>
					<p>{user.username}</p>
					<p className={isDark ? "text-white/60" : "text-gray-600"}>{user.email}</p>
				</div>
				<div>
					<Overview userId={user.username} variant={isDark ? "dark" : "light"} />
				</div>
			</div>
		</>
	)
}
