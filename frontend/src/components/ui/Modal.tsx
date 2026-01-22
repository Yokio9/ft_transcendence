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
import Link from "next/link"

export default function Modal ({
	open,
	setOpen,
	setGameId,
	winner
}: {
	open: boolean,
	setOpen: Dispatch<SetStateAction<boolean>>,
	setGameId: Dispatch<SetStateAction<number>>
	winner: number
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
						Le joueur {winner} a gagné la partie.
					</DialogDescription>
				</DialogHeader>
					Que voulez-vous faire maintenant ?
				<DialogFooter>
					<Button onClick={playAgain} type="button">Rejouer</Button>
					<Button asChild>
						<Link href='/gameMode'>Changer de mode de jeu</Link>
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	)
}
