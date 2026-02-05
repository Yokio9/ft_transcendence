export default function Circle ({color, size} : {color: string, size?: string}) {
	if (!size) {
		size = `xl:h-20 xl:w-20
			md:h-15 md:w-15
			sm:h-11 sm:w-11
			w-8 h-8` }
	return (
		<div className={`
			border-2
			${size}
			rounded-full
			shadow-lg
			${color}
		`}
		style={{
			background: color ? undefined : 'linear-gradient(to bottom, rgb(209, 213, 219), rgb(229, 231, 235))',
			boxShadow: color
				? `0 8px 20px rgba(0, 0, 0, 0.5), inset -2px -2px 5px rgba(0, 0, 0, 0.3), inset 2px 2px 5px rgba(255, 255, 255, 0.3)`
				: '0 8px 20px rgba(0, 0, 0, 0.4), inset -2px -2px 5px rgba(0, 0, 0, 0.2), inset 2px 2px 5px rgba(255, 255, 255, 0.5)',
			border: color ? '2px solid rgba(255, 255, 255, 0.2)' : '2px solid rgba(255, 255, 255, 0.3)'
		}}>
		</div>
	)
}