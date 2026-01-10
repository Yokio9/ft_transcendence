'use client'
import { useState } from "react";
import BoardCol from "@/src/components/BoardCol";

export default function Local () {
	const [player, setPlayer] = useState('bg-red-600');

	return (
		<div className="flex gap-4 bg-sky-950 p-6 border rounded-4xl">
			<BoardCol player={player} setPlayer={setPlayer} />
			<BoardCol player={player} setPlayer={setPlayer} />
			<BoardCol player={player} setPlayer={setPlayer} />
			<BoardCol player={player} setPlayer={setPlayer} />
			<BoardCol player={player} setPlayer={setPlayer} />
			<BoardCol player={player} setPlayer={setPlayer} />
			<BoardCol player={player} setPlayer={setPlayer} />
		</div>
	)
}