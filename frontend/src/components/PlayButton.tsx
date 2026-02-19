'use client'
import Link from "next/link"
import { usePathname } from "next/navigation";
import { useTheme } from "@/src/context/ThemeContext";

const hoverColors: Record<string, string> = {
	themes: "outline-yellow-200 hover:outline-2",
	themes_2: "outline-purple-400 hover:outline-2",
	themes_3: "outline-sky-400 hover:outline-2",
};

export default function PlayButton() {
	const pathname = usePathname();
	const { theme } = useTheme();

	if (pathname.includes('gameMode') || pathname === '/' || pathname === '/worlds')
		return null;

	return (
		<div className="flex justify-center pb-24">
			<Link href={'/gameMode'}
				className={`border-2 border-gray-200 bg-white rounded-xl text-base py-1.5 px-5
				text-center shadow-lg text-shadow cursor-pointer
				hover:scale-105 transition-transform duration-300
				${hoverColors[theme] || hoverColors.themes}`}
			>
				Jouer
			</Link>
		</div>
	)
}
