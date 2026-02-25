import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
	DialogFooter
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Dispatch, SetStateAction } from "react"
import Link from "next/link"

export default function MessageModal ({
	open,
	setOpen,
	what
}: {
	open: boolean,
	setOpen: Dispatch<SetStateAction<boolean>>,
	what: 'playerLeft' | 'connectionError'
}) {
	let message = '';
	if (what === 'playerLeft') {
		message = 'Votre adversaire a quitté la partie.';
	} else {
		message = 'Erreur de connexion au serveur. Veuillez réessayer.';
	}
	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Voilà qui est fâcheux !</DialogTitle>
				</DialogHeader>
				{message}
				<DialogFooter>
					<Button asChild>
						<Link href='/gameMode'>
							Retourner au choix du mode de jeu
						</Link>
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	)
}