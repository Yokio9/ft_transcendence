'use client'
import { useTheme } from "@/src/context/ThemeContext";
import Button from "@/src/components/Button";
import VideoBackground from "@/src/components/VideoBackground";

export default function Ia () {
	const { theme } = useTheme();

	return (
		<>
			<VideoBackground src={`/${theme}/home/videos/background.mp4`} />
			<div className="flex flex-col min-h-full items-center justify-center gap-y-10">
				<Button link="/ia/facile" text="Facile"/>
				<Button link="/ia/moyen" text="Moyen"/>
				<Button link="/ia/difficile" text="Difficile"/>
			</div>
		</>
	);
}