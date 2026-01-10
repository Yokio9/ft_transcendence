'use client'
import { useState } from "react";
import Circle from "./Circle"

export default function BoardCol ({
	player = '', setPlayer
} : {
	player?: string, setPlayer?: React.Dispatch<React.SetStateAction<string>>
}) {
	const [colors, setColors] = useState<string[]>([]);
	const player1 = 'bg-red-600';
	const player2 = 'bg-yellow-300';

	function addColor() {
		if (colors.length === 6)
			return;
		setColors([
			...colors, player
		])
		if (player == player1)
			setPlayer?.(player2);
		else
			setPlayer?.(player1);
	}

	return (
		<div onClick={addColor} className="flex flex-col gap-4">
			<Circle color={colors[5] ?? ''}/>
			<Circle color={colors[4] ?? ''}/>
			<Circle color={colors[3] ?? ''}/>
			<Circle color={colors[2] ?? ''}/>
			<Circle color={colors[1] ?? ''}/>
			<Circle color={colors[0] ?? ''}/>
		</div>
	)
}