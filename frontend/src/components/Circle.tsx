export default function Circle ({color} : {color: string}) {
	return (
		<div className={`
			border
			lg:h-20 lg:w-20
			md:h-15 md:w-15
			sm:h-11 sm:w-11
			w-8 h-8
			rounded-full
			${color || 'bg-white'}
		`}>
		</div>
	)
}