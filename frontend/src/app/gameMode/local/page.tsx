'use client'
import { useTheme } from "@/src/context/ThemeContext";
import Board from "../components/Board";
import VideoBackground from "../../../components/VideoBackground";
import { useState } from "react";
import { ScoreModal } from "../components/ScoreModal";

export default function Local () {
	const [gameId, setGameId] = useState(0);
	const { theme } = useTheme();

	return (
		<>
			<VideoBackground src={`/${theme}/local/videos/background.mp4`} />
			<div className="flex flex-col flex-wrap items-center content-center gap-10 mx-10 justify-center h-[80vh]">
				<ScoreModal />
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