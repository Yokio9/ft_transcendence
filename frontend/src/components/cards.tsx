export default function Card({text} : {text:string}) {
	return(
		<p className="border-2
		border-gray-200
		rounded-xl
		py-6
		px-10
		shadow-lg
		text-shadow
		cursor-pointer">
			{text}
		</p>
	)
};
