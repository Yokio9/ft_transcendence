'use client'
import { useState } from "react";
import Circle from "./Circle"

export default function BoardCol (/* {color = ''} : {color?: string} */) {
	const player = 'bg-red-600';
	const [colors, setColors] = useState<string[]>([]);

	function addColor() {
		setColors([
			...colors, player
		])
		console.log(colors);
	}

	return (
		<div onClick={addColor} className="flex flex-col gap-4">
			<Circle color={colors[5]}/>
			<Circle color={colors[4]}/>
			<Circle color={colors[3]}/>
			<Circle color={colors[2]}/>
			<Circle color={colors[1]}/>
			<Circle color={colors[0]}/>
		</div>
	)
}