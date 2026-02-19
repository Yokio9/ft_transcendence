import Link from "next/link"

export default function Button({text, link} : {text:string, link:string}) {
	return(
		<Link href={link} className="border-2
		border-gray-200
		bg-white
		rounded-xl
		text-2xl sm:text-3xl
		py-6
		px-10
		w-72
		text-center
		whitespace-nowrap
		shadow-lg
		text-shadow
		cursor-pointer
		outline-yellow-200 hover:outline-2
		">
			{text}
		</Link>
	)
};
