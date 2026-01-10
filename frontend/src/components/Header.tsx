import Link from "next/link"

export default function Header() {
	return (
		<div className="flex justify-between items-center border-b border-gray-400 text-xl h-10 px-5">
			<Link href={"/"}>Logo</Link>
			<Link href={"#"}>Profil</Link>
		</div>
	)
}