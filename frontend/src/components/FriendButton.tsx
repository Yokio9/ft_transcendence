import { UserCheck, UserMinus, UserPlus, UserX } from "lucide-react";

export default function FriendButton({action}: { action: "add" | "remove" | "accept" | "reject" }) {
	let color;
	let icon;
	if (action === 'add') {
		color = 'blue';
		icon = <UserPlus color="white" size={30} />;
	} else if (action === 'remove') {
		color = 'red';
		icon = <UserMinus color="white" size={30} />;
	} else if (action === 'accept') {
		color = 'green';
		icon = <UserCheck color="white" size={30} />;
	} else if (action === 'reject') {
		color = 'gray';
		icon = <UserX color="white" size={30} />;
	}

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