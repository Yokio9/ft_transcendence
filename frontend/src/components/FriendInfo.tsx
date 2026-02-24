import Image from "next/image"
import FriendButton from "./FriendButton";
import Link from "next/link";

export default function FriendInfo({
	avatar,
	name,
	wins,
	losses,
	link,
	action,
	onAction
}: {
	avatar: string
	name: string
	wins: number
	losses: number
	link: string
	action: "add" | "remove"
	onAction?: () => void
}) {
	return(
		<Link href={link} className="border py-2 px-5 flex items-center justify-between">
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
			<div onClick={(e) => {
				e.preventDefault();
				e.stopPropagation();
				onAction?.();
			}}>
				<FriendButton action={action} onClick={onAction} />
			</div>
		</Link>
	)
}