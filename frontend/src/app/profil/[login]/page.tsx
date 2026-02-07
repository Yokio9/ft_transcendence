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
			<div className="flex flex-col items-center font-semibold text-xl">
				<p>Player123</p>
				<p>player123@example.com</p>
			</div>
			<div className="">
				<Overview />
			</div>
		</div>
	)
}


/*
	return (
		<div className="w-9/12 mx-10">
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`} />
			<div className="flex flex-col items-center justify-center w-full">
				<div className="flex items-center gap-x-10 w-full">
					<div className="relative w-full">
						<div className="flex items-center gap-4 lg:gap-x-10 xl:gap-x-48 px-0 xl:px-15 w-full">
							<div className="flex flex-col gap-10 w-full">
								<div className="flex flex-col items-center font-semibold text-xl">
									<p>Player123</p>
									<p>player123@example.com</p>
								</div>
								<div className="h-[10vh]">
									<Overview />
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
*/