'use client'
import { useTheme } from "@/src/context/ThemeContext";
import Image from "next/image";
import Button from "@/src/components/Button";
import VideoBackground from "@/src/components/VideoBackground";
import { UnderlineTabs } from "@/src/components/UnderlineTabs";

export default function Profil () {
	const { theme } = useTheme();

	return (
		<>
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`} />
			<div className="flex flex-col items-center justify-center py-10">
				<div className="flex items-center gap-x-10">
					<div className="relative">
						<div className="flex items-center gap-1">
							{/* <Image
								src={`/${theme}/profil/icons/avatar_1.png`}
								alt="Profil"
								width={320}
								height={100}
							/> */}
							<div>
								<div className="border border-black">
									<p>Player123</p>
									<p>player123@example.com</p>
								</div>
								<UnderlineTabs />
							</div>
						</div>
					</div>
					{/* <div className="absolute bottom-45 left-1/2 -translate-x-1/2 bg-white">
							<Button link="/" text="JOUER"/>
					</div> */}
				</div>
			</div>
		</>
	)
}
