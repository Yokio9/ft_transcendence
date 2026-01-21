'use client'
import { useTheme } from "@/src/context/ThemeContext";
import Image from "next/image"
import VideoBackground from "../../../components/VideoBackground";


export default function Ligne () {
	const { theme } = useTheme();

	return (
		<>
			<VideoBackground src={`/${theme}/ligne/videos/background.mp4`}/>

			<Image
				src={`/${theme}/ligne/images/ligne.gif`}
				alt="ligne"
				width={400}
				height={400}
			/>

		</>
	)
}
