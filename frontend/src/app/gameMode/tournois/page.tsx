import Image from "next/image"
import VideoBackground from "../../../components/VideoBackground";


export default function Tournois () {
	return (
		<>
			<VideoBackground src="/themes/tournois/videos/background.mp4"/>

			<Image
				src="/themes/tournois/images/tournois.jpg"
				alt="Tournois"
				width={800}
				height={600}
			/>

		</>
	)
}
