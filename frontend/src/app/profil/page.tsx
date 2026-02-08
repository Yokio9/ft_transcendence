'use client'
import { useTheme } from "@/src/context/ThemeContext";
import Image from "next/image"
import VideoBackground from "@/src/components/VideoBackground";
import Button from "@/src/components/Button";
import { mockUser } from "@/mockData/mockUser";

export default function Profil () {
	const { theme } = useTheme();

	return (
		<>
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`}/>
			<Image
				src={`/${theme}/profil/icons/avatar_1.png`}
				alt="Profil"
				width={450}
				height={110}
			/>
			<div className="flex flex-col min-h-full items-center justify-center gap-y-10">
				<Button link={`/profil/${mockUser.login}`} text="Connection"/>
				<Button link="http://localhost:3001/auth/42" text="Connection avec 42"/>
			</div>
		</>
	)
}