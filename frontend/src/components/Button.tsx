'use client'
import Link from "next/link"
import { useTheme } from "@/src/context/ThemeContext";

const hoverColors: Record<string, string> = {
	themes: "outline-yellow-200 hover:outline-2",
	themes_2: "outline-purple-400 hover:outline-2",
	themes_3: "outline-sky-400 hover:outline-2",
};

export default function Button({text, link} : {text:string, link:string}) {
	const { theme } = useTheme();
	return(
		<Link href={link} className={`border-2
		border-gray-200
		bg-white
		rounded-xl
		text-2xl sm:text-3xl
		py-6
		px-10
		w-72
		text-center
		whitespace-nowrap
		shadow-lg
		text-shadow
		cursor-pointer
		${hoverColors[theme] || hoverColors.themes}
		`}>
			{text}
		</Link>
	)
};
