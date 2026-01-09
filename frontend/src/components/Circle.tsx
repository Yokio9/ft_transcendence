export default function Circle ({color} : {color?: string}) {
	return (
		<div className={`
			border h-15 w-15 rounded-full ${color || 'bg-white'}
		`}>
		</div>
	)
}