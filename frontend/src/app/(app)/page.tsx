'use client'
import { useEffect } from "react";
import { useTheme } from "@/src/context/ThemeContext";
import { useAudio } from "@/src/context/AudioContext";
import Button from "../../components/Button";
import VideoBackground from "../../components/VideoBackground";

export default function App() {
	const { theme } = useTheme();
	const { playMusic } = useAudio();

	useEffect(() => {
		playMusic('home', theme);
	}, [playMusic, theme]);

	return (
		<>
			<VideoBackground src={`/${theme}/home/videos/background.mp4`} />
			<div className="flex flex-col min-h-full items-center justify-center gap-y-10">
				<Button link="/gameMode" text="Commencer"/>
			</div>
		</>
	);
}
