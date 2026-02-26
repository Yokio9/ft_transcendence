import { UserCheck, UserMinus, UserPlus, UserX } from "lucide-react";

export default function FriendButton({action, onClick}: { 
	action: "add" | "remove" | "accept" | "reject";
	onClick?: () => void; 
}) {
	let color;
	let icon;
	if (action === 'add') {
		color = `from-blue-400 to-blue-500 hover:from-blue-500
		hover:to-blue-600 border-blue-600 hover:border-blue-700`;
		icon = <UserPlus color="white" size={30} />;
	} else if (action === 'remove') {
		color = `from-red-400 to-red-500 hover:from-red-500
		hover:to-red-600 border-red-600 hover:border-red-700`;
		icon = <UserMinus color="white" size={30} />;
	} else if (action === 'accept') {
		color = `from-green-400 to-green-500 hover:from-green-500
		hover:to-green-600 border-green-600 hover:border-green-700`;
		icon = <UserCheck color="white" size={30} />;
	} else if (action === 'reject') {
		color = `from-gray-400 to-gray-500 hover:from-gray-500
		hover:to-gray-600 border-gray-600 hover:border-gray-700`;
		icon = <UserX color="white" size={30} />;
	}

	return (
		<div>
			<button onClick={onClick} className={`p-1 rounded-lg
			bg-linear-to-b
			border-b-4
			${color}
			active:border-b-2
			active:translate-y-1
			active:brightness-95
			transition-all duration-150`}>
				{icon}
			</button>
		</div>
	)
}