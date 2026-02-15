import { UserMinus, UserPlus } from "lucide-react";

export default function FriendButton({action}: {action: string}) {
	const color = action === 'add' ? 'blue' : 'red';
	const icon = action === 'add'
		? <UserPlus color="white" size={30} />
		: <UserMinus color="white" size={30} />;

	return (
		<div>
			<button className={`p-1 rounded-lg
			bg-linear-to-b from-${color}-400 to-${color}-500
			hover:from-${color}-500 hover:to-${color}-600
			border-b-4 border-${color}-600
			hover:border-${color}-700
			active:border-b-2
			active:translate-y-1
			active:brightness-95
			transition-all duration-150`}
			>
				{icon}
			</button>
		</div>
	)
}