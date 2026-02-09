'use client'
import { useTheme } from "@/src/context/ThemeContext";
import VideoBackground from "@/src/components/VideoBackground";
import { Overview } from "@/src/components/Overview";

export default function Profil () {
	const { theme } = useTheme();

	return (
		<div className="flex flex-col gap-10 justify-start
			[@media(width<=500px)]:gap-5 [@media(width<=500px)]:
		">
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`} />
			<div className="flex flex-col items-center justify-center w-full">
				<div className="flex items-center gap-x-10 w-full">
					<div className="relative w-full">
						<div className="flex items-center gap-4 lg:gap-x-10 xl:gap-x-48 px-0 xl:px-15 w-full">
						<Image className="flex self-start lg:w-80 mt-0 w-50 sm:mt-30 h-auto"
							src={`/${theme}/profil/icons/avatar_1.png`}
							alt="Profil"
							width={320}
							height={100}
							style={{ width: "auto", height: "auto" }}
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
				</div>
			</div>
		</div>
	)
}
