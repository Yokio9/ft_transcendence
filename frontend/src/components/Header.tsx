'use client'
import { useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { useTheme } from "@/src/context/ThemeContext";
import { useAudio } from "@/src/context/AudioContext";
import AudioControls from "./AudioControls"
import Menu from "@/src/components/Menu"

export default function Header() {
	const { theme } = useTheme();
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
			<div className="flex items-center gap-4">
				<AudioControls />
				<Menu />
			</div>
		</div>
	)
}