import BoardRow from "./BoardRow"

export default function Board () {
	return (
		<div className="flex flex-col gap-4 bg-sky-950 p-6 border rounded-4xl">
			<BoardRow />
			<BoardRow />
			<BoardRow />
			<BoardRow />
			<BoardRow />
			<BoardRow />
		</div>
	)
}