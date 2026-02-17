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
		<Link href={link} className="border py-2 flex items-center justify-between">
			<div className="flex items-center justify-around w-full">
				<div className="flex-1 text-center">
					{rank}
				</div>
				<div className="flex-1">
					<Image
					src={avatar}
					alt="Profil"
					width={40}
					height={40}
					/>
				</div>
				<div className="font-semibold flex-1 text-center">
					{name}
				</div>
				<div className="flex-1 text-center">{gamesWon}</div>
				<div className="flex-1 text-center">{winrate}%</div>
			</div>
		</Link>
	)
}