'use client'
import { useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation";
import { useTheme } from "@/src/context/ThemeContext";
import { useAudio } from "@/src/context/AudioContext";
import AudioControls from "./AudioControls"
import Menu from "@/src/components/Menu"

export default function Header() {
	const pathname = usePathname();
	const { theme } = useTheme();
	const { playMusic } = useAudio();

	useEffect(() => {
		playMusic('home', theme);
	}, [playMusic, theme]);

	let playButton;
	if (!pathname.includes('gameMode') && pathname !== '/')
		playButton = <Link href={'/gameMode'}>Jouer</Link>
	const isDark = theme === 'themes_2';
	return (
		<div className={`relative flex justify-between items-center text-xl h-20 px-5 ${isDark ? "text-white" : ""}`}>
			{isDark && (
				<>
					<div className="absolute left-0 top-0 h-full w-1/3 backdrop-blur-md bg-white/15 rounded-br-2xl"
						style={{ maskImage: "linear-gradient(to right, black 60%, transparent 100%)", WebkitMaskImage: "linear-gradient(to right, black 60%, transparent 100%)" }} />
					<div className="absolute right-0 top-0 h-full w-1/3 backdrop-blur-md bg-white/15 rounded-bl-2xl"
						style={{ maskImage: "linear-gradient(to left, black 60%, transparent 100%)", WebkitMaskImage: "linear-gradient(to left, black 60%, transparent 100%)" }} />
				</>
			)}
			<Link href={"/gameMode"} className="relative z-10">
				<Image
					src="/shared/icons/logo_2.png"
					alt="logo"
					width={80}
					height={80}
					priority
				/>
			</Link>

			<div className="relative z-10">{playButton}</div>

			<div className="relative z-10 flex items-center gap-4">
				<AudioControls />
				<Menu />
			</div>
		</div>
	)
}