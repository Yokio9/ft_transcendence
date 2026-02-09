'use client'
import { useTheme } from "@/src/context/ThemeContext";
import Button from "@/src/components/Button";
import VideoBackground from "@/src/components/VideoBackground";

export default function App() {
	const { theme } = useTheme();
	return (
		<>
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`}/>
			<div className="flex flex-col min-h-full items-center justify-center gap-y-10">
				<Button link="/gameMode/local" text="Joue en local"/>
				<Button link="/gameMode/ligne" text="Joue en ligne"/>
				<Button link="/gameMode/ia" text="Joue contre une IA"/>
				<Button link="/gameMode/tournois" text="Tournois"/>
				<Button link="/gameMode/spectateur" text="Spectateur"/>
			</div>
		</>
	);
}
