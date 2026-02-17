import Image from "next/image"
import Link from "next/link";

export default function Leader({
	rank,
	avatar,
	name,
	gamesWon,
	winrate,
	link
}: {
	rank: number
	avatar: string
	name: string
	gamesWon: number
	winrate: number
	link: string
}) {
	return(
		<Link href={link} className="py-1 px-3 rounded-xl
		flex items-center justify-between w-full bg-white/50 backdrop-blur-sm hover:bg-white/70 transition-colors text-gray-900">
			<div className="flex-1 text-center font-bold">
				{rank}
			</div>
			<div className="flex-1">
				<Image
				src={avatar}
				alt="Profil"
				width={40}
				height={40}
				className="rounded-full object-cover w-10 h-10"
				/>
			</div>
			<div className="font-semibold flex-1 text-center">
				{name}
			</div>
			<div className="flex-1 text-center">{gamesWon}</div>
			<div className="flex-1 text-center">{winrate}%</div>
		</Link>
	)
}