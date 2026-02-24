import Image from "next/image"
import FriendButton from "./FriendButton";
import Link from "next/link";

export default function FriendRequest({
	avatar,
	name,
	lastSeenAt,
	link,
	onAccept,
	onReject,
}: {
	avatar: string
	name: string
	lastSeenAt?: string | null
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
					<p className="text-gray-500 text-sm">
						{lastSeenAt ? `Vu le ${new Date(lastSeenAt).toLocaleDateString('fr-FR')}` : 'En attente'}
					</p>
				</div>
			</div>
			<div className="flex w-4/12 justify-between">
				<div onClick={(e) => {
					e.preventDefault();
					e.stopPropagation();
					onAccept?.();
				}}>
					<FriendButton action="accept" onClick={onAccept} />
				</div>
				<div onClick={(e) => {
					e.preventDefault();
					e.stopPropagation();
					onReject?.();
				}}>
					<FriendButton action="reject" onClick={onReject}/>
				</div>
			</div>
		</Link>
	)
}