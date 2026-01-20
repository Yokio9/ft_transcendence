'use client'
import { useTheme } from "@/src/context/ThemeContext";
import Board from "../../components/Board";
import VideoBackground from "../../components/VideoBackground";

export default function Local () {
	const { theme } = useTheme();

	return (
		<>
			<VideoBackground src={`/${theme}/local/videos/background.mp4`} />
			<Board
				mode="local"
				theme={theme as 'themes' | 'themes_2' | 'themes_3'}
			/>
		</>
	)
}