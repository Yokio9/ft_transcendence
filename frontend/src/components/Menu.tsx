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
	Globe,
	Gamepad2,
	Trophy
} from "lucide-react"
import { useEffect } from "react";
import { useTheme } from "@/src/context/ThemeContext";
import { useAuth } from "@/src/hooks";
import { useAudio } from "@/src/context/AudioContext";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Menu() {
	const { theme } = useTheme();
	const { user, logout, refreshUser } = useAuth();
	const { stopMusic } = useAudio();
	const router = useRouter();

    const handleLogout = () => {
        stopMusic();
        logout();
        router.push("/");
    };

	useEffect(() => {
		window.addEventListener('avatar-updated', refreshUser);
		return () => window.removeEventListener('avatar-updated', refreshUser);
	}, []);

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button variant="ghost" size="icon" className="rounded-full hover:cursor-pointer">
					<Avatar>
						<AvatarImage src={user?.avatarUrl || `/${theme}/profil/icons/avatar_1.png`} alt="shadcn" />
						<AvatarFallback>Menu</AvatarFallback>
					</Avatar>
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent>
				<DropdownMenuItem asChild>
					<Link href={user ? `/profil/${user.username}` : "#"}>
						<UserIcon />
						Profil
					</Link>
				</DropdownMenuItem>
				<DropdownMenuItem asChild>
					<Link href={user ? `/profil/${user.username}/history` : "#"}>
						<Gamepad2 />
						Historique
					</Link>
				</DropdownMenuItem>
				<DropdownMenuItem asChild>
					<Link href="/leaderboard">
						<Trophy />
						Classement
					</Link>
				</DropdownMenuItem>
				<DropdownMenuItem asChild>
					<Link href="/worlds">
						<Globe />
						Worlds
					</Link>
				</DropdownMenuItem>
				<DropdownMenuItem asChild>
					<Link href="/settings">
						<SettingsIcon />
						Paramètres
					</Link>
				</DropdownMenuItem>
				<DropdownMenuSeparator />
			<DropdownMenuItem variant="destructive" onClick={handleLogout}>
					<LogOutIcon />
					Se déconnecter
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	)
}
