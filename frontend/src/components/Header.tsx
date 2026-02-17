'use client'
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation";
import { useTheme } from "@/src/context/ThemeContext";
import AudioControls from "./AudioControls"
import Menu from "@/src/components/Menu"

export default function Header() {
	const pathname = usePathname();
	const { theme } = useTheme();
	let playButton;
	if (!pathname.includes('gameMode') && pathname !== '/')
		playButton = <Link href={'/gameMode'}>Jouer</Link>
	const isDark = theme === 'themes_2';
	return (
		<div className={`flex justify-between items-center text-xl h-20 px-5 ${isDark ? "bg-white/20 backdrop-blur-sm text-white" : ""}`}>
		<Link href={"/gameMode"}>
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