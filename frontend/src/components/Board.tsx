'use client'
import BoardCol from "./BoardCol"

export default function Board () {

	return (
		<div className="flex gap-4 bg-sky-950 p-6 border rounded-4xl">
			<BoardCol />
			<BoardCol />
			<BoardCol />
			<BoardCol />
			<BoardCol />
			<BoardCol />
			<BoardCol />
		</div>
	)
}
