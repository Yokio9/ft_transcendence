import Image from "next/image"
import VideoBackground from "../../components/VideoBackground";

export default function Profil () {
	return (
		<>
			<VideoBackground src="/themes/profil/videos/background.mp4"
			/>
			<Image
				src="/themes/profil/icons/avatar_1.png"
				alt="Profil"
				width={110}
				height={110}
			/>
			<Image
				src="/themes/profil/images/profil_1.jpg"
				alt="Profil"
				width={800}
				height={600}
			/>
		</>
	)
}
