'use client'
import Board from "../../../components/Board";
import VideoBackground from "../../../components/VideoBackground";

export default function Local () {


	return (
		<>
			<VideoBackground src="/themes/local/videos/background.mp4" />
			<Board
				mode="local"
				theme="themes"
			/>
		</>
	)
}