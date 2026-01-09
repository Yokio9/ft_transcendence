import BoardCol from "./BoardCol"

export default function Board () {
	//const color = [ 'bg-red-600', 'bg-yellow-600' ];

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