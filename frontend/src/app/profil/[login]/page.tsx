'use client'
import { useTheme } from "@/src/context/ThemeContext";
import Image from "next/image";
import Button from "@/src/components/Button";
import VideoBackground from "@/src/components/VideoBackground";
import { Overview } from "@/src/components/Overview";

export default function Profil () {
	const { theme } = useTheme();

	return (
		<div className="w-full mx-10">
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`} />
			<div className="flex flex-col items-center justify-center w-full">
				<div className="flex items-center gap-x-10 w-full">
					<div className="relative w-full">
						<div className="flex items-center gap-4 lg:gap-x-10 xl:gap-x-48 px-0 xl:px-15 w-full">
							<Image className="flex self-start"
								src={`/${theme}/profil/icons/avatar_1.png`}
								alt="Profil"
								width={320}
								height={100}
							/>
							<div className="flex flex-col gap-10 w-full">
								<div className="flex flex-col items-center font-semibold text-xl">
									<p>Player123</p>
									<p>player123@example.com</p>
								</div>
								<Overview />
							</div>
						</div>
					</div>
					{/* <div className="absolute bottom-45 left-1/2 -translate-x-1/2 bg-white">
							<Button link="/" text="JOUER"/>
					</div> */}
				</div>
			</div>
		</div>
	)
}
