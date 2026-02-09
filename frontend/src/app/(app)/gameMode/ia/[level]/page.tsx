'use client'
import { useTheme } from "@/src/context/ThemeContext";
import Board from "@/src/app/(app)/gameMode/components/Board";
import VideoBackground from "@/src/components/VideoBackground";
import { useState } from "react";

import { use } from 'react';

export default function Level({ params }: { params: Promise<{ level: string }> }) {
	const [gameId, setGameId] = useState(0);

	const { theme } = useTheme();
	const { level } = use(params);

	return (
		<div>
			<VideoBackground src={`/${theme}/ia/videos/background.mp4`} />
			<Board
				key={gameId}
				mode="ai"
				level={level}
				theme={theme as 'themes' | 'themes_2' | 'themes_3'}
				setGameId={setGameId}
			/>
		</div>
	)
}
