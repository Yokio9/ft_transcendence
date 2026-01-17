import Image from "next/image"
import VideoBackground from "../../../components/VideoBackground";


export default function Ligne () {
	return (
		<>
			<VideoBackground src="/themes/ligne/videos/background.mp4"/>

			<Image
				src="/themes/ligne/images/ligne.gif"
				alt="ligne"
				width={400}
				height={400}
			/>

		</>
	)
}
