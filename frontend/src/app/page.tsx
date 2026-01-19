'use client'
import { useTheme } from "@/src/context/ThemeContext";
import Button from "../components/Button";
import VideoBackground from "../components/VideoBackground";

export default function App() {
	const { theme } = useTheme();
	return (
		<>
			<VideoBackground src={`/${theme}/home/videos/background.mp4`} />
			<div className="flex flex-col min-h-full items-center justify-center gap-y-10">
				<Button link="/local" text="Joue en local"/>
				<Button link="/ligne" text="Joue en ligne"/>
				<Button link="/ia" text="Joue contre une IA"/>
				<Button link="/tournois" text="Tournois"/>
			</div>
		</>
	);
}
