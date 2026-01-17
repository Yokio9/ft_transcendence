import Button from "@/src/components/Button";
import VideoBackground from "@/src/components/VideoBackground";

export default function Ia () {
	return (
		<>
			<VideoBackground src="/themes/home/videos/background.mp4" />
			<div className="flex flex-col min-h-full items-center justify-center gap-y-10">
				<Button link="/gameMode/ia/facile" text="Facile"/>
				<Button link="/gameMode/ia/moyen" text="Moyen"/>
				<Button link="/gameMode/ia/difficile" text="Difficile"/>
			</div>
		</>
	);
}