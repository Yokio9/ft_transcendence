import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
	DialogFooter
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Dispatch, SetStateAction } from "react"

export default function Modal ({
	open,
	setOpen,
	setGameId
}: {
	open: boolean,
	setOpen: Dispatch<SetStateAction<boolean>>,
	setGameId: Dispatch<SetStateAction<number>>
}) {
	function playAgain (event: React.MouseEvent<HTMLButtonElement>) {
		event.preventDefault();
		setGameId(prev => prev + 1);
		setOpen(false);
	}

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Félicitations !</DialogTitle>
					<DialogDescription>
						Le joueur 1 a gagné la partie.
					</DialogDescription>
				</DialogHeader>
					Que voulez-vous faire maintenant ?
				<DialogFooter>
					<Button onClick={playAgain} type="button">Rejouer</Button>
					<Button type="button">Changer de mode de jeu</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	)
}
