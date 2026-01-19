'use client'
import { useTheme } from "@/src/context/ThemeContext";
import Image from "next/image"
import VideoBackground from "@/src/components/VideoBackground";


export default function Tournois () {
	const { theme } = useTheme();

	return (
		<>
			<VideoBackground src={`/${theme}/tournois/videos/background.mp4`}/>

			<Image
				src={`/${theme}/tournois/images/tournois.jpg`}
				alt="Tournois"
				width={800}
				height={600}
			/>

		</>
	)
}
