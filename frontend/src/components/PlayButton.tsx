'use client'
import Link from "next/link"
import { usePathname } from "next/navigation";

export default function PlayButton() {
	const pathname = usePathname();

	if (pathname.includes('gameMode') || pathname === '/' || pathname === '/worlds')
		return null;

	return (
		<div className="flex justify-center pb-24">
			<Link href={'/gameMode'}
				className="border-2 border-gray-200 bg-white rounded-xl text-base py-1.5 px-5
				text-center shadow-lg text-shadow cursor-pointer outline-yellow-200 hover:outline-2
				hover:scale-105 transition-transform duration-300"
			>
				Jouer
			</Link>
		</div>
	)
}
