'use client'
import { useTheme } from "@/src/context/ThemeContext";
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation";
import AudioControls from "./AudioControls"

export default function Header() {
	const { theme } = useTheme();
	const pathname = usePathname();
	let playButton;
	if (!pathname.includes('gameMode') && pathname !== '/')
		playButton = <Link href={'/gameMode'}>Jouer</Link>
	return (
		<div className="flex justify-between items-center border-b border-gray-400 text-xl h-20 px-5">
			<Link href={"/"}>
			<Image
						src="/shared/icons/logo_2.png"
						alt="logo"
						width={80}
						height={80}
				/>
			</Link>

			{playButton}

			<Link href="/shop">
				Boutique
			</Link>

			<Link href={"/profil"} className="flex items-center gap-2 hover:opacity-70 transition">
			<Image
			<div className="flex items-center gap-4">
				<AudioControls />
				<Link href={"/profil"} className="flex items-center gap-2 hover:opacity-70 transition">
				<Image
						src={`/${theme}/profil/icons/avatar_1.png`}
						alt="Profil"
						width={33}
						height={30}
				/>
						Profil
			</Link>
				</Link>
			</div>

		</div>
	)
}