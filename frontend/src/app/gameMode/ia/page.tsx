import Button from "@/src/components/Button";
import VideoBackground from "@/src/components/VideoBackground";

export default function Ia () {
	return (
		<>
			<VideoBackground src="/themes/home/videos/background.mp4" />
			<div className="flex flex-col min-h-full items-center justify-center gap-y-10">
				<Button link="/gameMode/ia/easy" text="Facile"/>
				<Button link="/gameMode/ia/medium" text="Moyen"/>
				<Button link="/gameMode/ia/hard" text="Difficile"/>
				<Button link="/gameMode/ia/expert" text="Expert"/>
			</div>
		</>
	);
}