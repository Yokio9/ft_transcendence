import VideoBackground from "../../components/VideoBackground";
import Board from "@/src/components/Board";

export default function Ia () {
	return (
		<div>
			<VideoBackground src="/themes/ia/videos/background.mp4"/>
			<Board
				mode="ai"
				theme="themes"
			/>
		</div>
	)
}




