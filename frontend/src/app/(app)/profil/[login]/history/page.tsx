'use client'
import { useTheme } from "@/src/context/ThemeContext";
import { useAuth } from "@/src/hooks";
import VideoBackground from "@/src/components/VideoBackground";
import { Overview } from "@/src/components/Overview";

export default function History () {
	const { theme } = useTheme();
	const { user, loading } = useAuth();

	if (loading) return <p>Chargement...</p>;
    if (!user) return <p>Non connecté</p>;

	return (
		<div className="flex flex-col gap-10 justify-start
			[@media(width<=500px)]:gap-5 [@media(width<=500px)]:
		">
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`} />
			<div className="flex flex-col items-center font-semibold text-xl">
				<p>{user.username}</p>
				<p>{user.email}</p>
			</div>
			<div className="">
				<Overview userId={user.username} />
			</div>
		</div>
	)
}
