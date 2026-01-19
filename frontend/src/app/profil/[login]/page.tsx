import Image from "next/image";
import Button from "@/src/components/Button";
import VideoBackground from "@/src/components/VideoBackground";

export default function Profil () {
	return (
		<>
			<VideoBackground src="/themes/profil/videos/background.mp4" />
			<div className="flex flex-col items-center justify-center py-10">
				<div className="flex items-center gap-x-10">
					<div className="relative">
						<div className="flex items-center gap-1">
							<Image
								src="/themes/profil/icons/avatar_1.png"
								alt="Profil"
								width={200}
								height={100}
							/>
							<Image
								src="/themes/profil/images/profil_2.png"
								alt="Profil_1"
								width={610}
								height={10}
							/>
							<Image
								src="/shared/images/themes_list.png"
								alt="themes_list"
								width={400}
								height={10}
							/>

						</div>
					</div>
					<div className="absolute bottom-45 left-1/2 -translate-x-1/2 bg-white">
							<Button link="/" text="JOUER"/>
					</div>
				</div>
			</div>
		</>
	)
}
