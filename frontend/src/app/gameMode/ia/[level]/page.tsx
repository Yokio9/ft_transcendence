import Board from "@/src/app/gameMode/components/Board";
import VideoBackground from "@/src/components/VideoBackground";

export default async function Level ({
	params,
}: {
	params: Promise<{ level: string }>;
}) {
	const { level } = await params;

	return (
		<div>
			<VideoBackground src="/themes/ia/videos/background.mp4"/>
			<Board
				mode="ai"
				level={level}
				theme="themes"
			/>
		</div>
	)
}
