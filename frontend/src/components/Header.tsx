'use client'
import { useTheme } from "@/src/context/ThemeContext";
import Link from "next/link"
import Image from "next/image"
import AudioControls from "./AudioControls"

export default function Header() {
	const { theme } = useTheme();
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
			</div>

		</div>
	)
}