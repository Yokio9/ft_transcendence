'use client'
import { useTheme } from "@/src/context/ThemeContext";
import Board from "../components/Board";
import VideoBackground from "../../../../components/VideoBackground";
import { useState } from "react";

export default function Local () {
	const [gameId, setGameId] = useState(0);
	const { theme } = useTheme();

	return (
		<>
			<VideoBackground src={`/${theme}/local/videos/background.mp4`} />
			<div className="flex flex-col flex-wrap items-center content-center mx-10 justify-center h-[80vh] [@media(width<=500px)]:h-[55vh]">
				<Board
				key={gameId}
				mode="local"
				theme={theme as 'themes' | 'themes_2' | 'themes_3'}
				setGameId={setGameId}
				/>
			</div>
		</>
	)
}