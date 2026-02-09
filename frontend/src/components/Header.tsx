'use client'
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation";
import AudioControls from "./AudioControls"
import Menu from "@/src/components/Menu"

export default function Header() {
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
					priority
			/>
		</Link>

			{playButton}

		<div className="flex items-center gap-4">
			<AudioControls />
			<Menu />
		</div>

		</div>
	)
}