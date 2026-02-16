export default function Circle ({color, size, flat} : {color: string, size?: string, flat?: boolean}) {
	if (!size) {
		size = `
			2xl:h-25 2xl:w-25
			xl:h-20 xl:w-20
			[@media(width>=1088px)]:h-14
			[@media(width>=1088px)]:w-14
			sm:h-11 sm:w-11
			w-8 h-8
			[@media(width<=400px)]:h-6
			[@media(width<=400px)]:w-6
		` }
	return (
		<div className={`
			flex
			self-center
			border-2
			${size}
			rounded-full
			${flat ? '' : 'shadow-lg'}
			${color}
		`}
		style={flat ? {
			border: '2px solid rgba(0, 0, 0, 0.1)'
		} : {
			background: color ? undefined : 'linear-gradient(to bottom, rgb(209, 213, 219), rgb(229, 231, 235))',
			boxShadow: color
				? `0 8px 20px rgba(0, 0, 0, 0.5), inset -2px -2px 5px rgba(0, 0, 0, 0.3), inset 2px 2px 5px rgba(255, 255, 255, 0.3)`
				: '0 8px 20px rgba(0, 0, 0, 0.4), inset -2px -2px 5px rgba(0, 0, 0, 0.2), inset 2px 2px 5px rgba(255, 255, 255, 0.5)',
			border: color ? '2px solid rgba(255, 255, 255, 0.2)' : '2px solid rgba(255, 255, 255, 0.3)'
		}}>
		</div>
	)
}