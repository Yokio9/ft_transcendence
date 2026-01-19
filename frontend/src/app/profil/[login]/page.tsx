import Image from "next/image";
import Link from "next/link";
import Button from "@/src/components/Button";
import VideoBackground from "@/src/components/VideoBackground";

export default async function Profil ({
	searchParams
}: {
	searchParams: Promise<{ theme?: string }>
}) {
	const params = await searchParams;
	const theme = params.theme || "themes";

	return (
		<>
			<VideoBackground src={`/${theme}/profil/videos/background.mp4`} />
			<div className="flex flex-col items-center justify-center py-10">
				<div className="flex items-center gap-x-10">
					<div className="relative">
						<div className="flex items-center gap-1">
							<Image
								src={`/${theme}/profil/icons/avatar_1.png`}
								alt="Profil"
								width={200}
								height={100}
							/>
							<Image
								src={`/${theme}/profil/images/profil_2.png`}
								alt="Profil_1"
								width={610}
								height={10}
							/>
							<Link href="/shop">
								<Image
									src="/shared/images/themes_list.png"
									alt="themes_list"
									width={400}
									height={10}
									className="cursor-pointer"
								/>
							</Link>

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
