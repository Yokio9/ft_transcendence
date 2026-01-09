import Circle from "./Circle"

export default function BoardRow () {
	return (
		<div className="flex gap-4">
			<Circle/>
			<Circle/>
			<Circle/>
			<Circle/>
			<Circle/>
			<Circle/>
			<Circle/>
		</div>
	)
}