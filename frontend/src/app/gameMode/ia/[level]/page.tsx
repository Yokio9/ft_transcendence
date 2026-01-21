'use client'
import { useTheme } from "@/src/context/ThemeContext";
import Board from "@/src/app/gameMode/components/Board";
import VideoBackground from "@/src/components/VideoBackground";

import { use } from 'react';

export default function Level({ params }: { params: Promise<{ level: string }> }) {

	const { theme } = useTheme();
	const { level } = use(params);

	return (
		<div>
			<VideoBackground src={`/${theme}/ia/videos/background.mp4`} />
			<Board
				mode="ai"
				level={level}
				theme={theme as 'themes' | 'themes_2' | 'themes_3'}
			/>
		</div>
	)
}
