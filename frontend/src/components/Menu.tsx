import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
	LogOutIcon,
	SettingsIcon,
	UserIcon,
	ShoppingCart,
	Gamepad2,
	Trophy
} from "lucide-react"
import { useTheme } from "@/src/context/ThemeContext";
import Link from "next/link";

export default function Menu() {
	const { theme } = useTheme();
	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button variant="ghost" size="icon" className="rounded-full hover:cursor-pointer">
					<Avatar>
						<AvatarImage src={`/${theme}/profil/icons/avatar_1.png`} alt="shadcn" />
						<AvatarFallback>LR</AvatarFallback>
					</Avatar>
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent>
				<DropdownMenuItem asChild>
					<Link href="/profil">
						<UserIcon />
						Profil
					</Link>
				</DropdownMenuItem>
				<DropdownMenuItem asChild>
					<Link href="/profil">
						<Gamepad2 />
						Historique
					</Link>
				</DropdownMenuItem>
				<DropdownMenuItem asChild>
					<Link href="/profil">
						<Trophy />
						Classement
					</Link>
				</DropdownMenuItem>
				<DropdownMenuItem asChild>
					<Link href="/shop">
						<ShoppingCart />
						Boutique
					</Link>
				</DropdownMenuItem>
				<DropdownMenuItem asChild>
					<Link href="#">
						<SettingsIcon />
						Paramètres
					</Link>
				</DropdownMenuItem>
				<DropdownMenuSeparator />
			<DropdownMenuItem variant="destructive" asChild>
					<Link href="#">
						<LogOutIcon />
						Se déconnecter
					</Link>
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	)
}
