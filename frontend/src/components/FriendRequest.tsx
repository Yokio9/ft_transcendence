import Image from "next/image"
import FriendButton from "./FriendButton";
import Link from "next/link";

export default function FriendRequest({
	avatar,
	name,
	wins,
	losses,
	link,
	onAccept,
	onReject,
}: {
	avatar: string
	name: string
	wins: number
	losses: number
	link: string
	onAccept?: () => void
	onReject?: () => void
}) {
	return(
		<Link href={link} className="border py-2 p px-5 flex items-center justify-between">
			<div className="flex items-center gap-3">
				<Image
				src={avatar}
				alt="Profil"
				width={40}
				height={40}
				/>
				<div className="">
					<div className="font-semibold">
						{name}
					</div>
					<p className="text-gray-500">{`${wins}V ${losses}D`}</p>
				</div>
			</div>
			<div className="flex w-4/12 justify-between">
				<FriendButton action="accept" onClick={onAccept} />
				<FriendButton action="reject" onClick={onReject}/>
			</div>
		</Link>
	)
}