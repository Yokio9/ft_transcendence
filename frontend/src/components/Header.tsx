import Link from "next/link"
import Image from "next/image"

export default function Header() {
	return (
		<div className="flex justify-between items-center border-b border-gray-400 text-xl h-20 px-5">
			<Link href={"/"}>
			 <Image
    				src="/shared/icons/logo_2.png"
    				alt="logo"
    				width={80}
   					height={80}
  			/>
			</Link>

			<Link href={"/profil"} className="flex items-center gap-2 hover:opacity-70 transition">
 			 <Image
    				src="/themes/profil/icons/avatar_1.png"
    				alt="Profil"
    				width={30}
   					height={30}
  			/>
  					Profil
			</Link>

		</div>
	)
}