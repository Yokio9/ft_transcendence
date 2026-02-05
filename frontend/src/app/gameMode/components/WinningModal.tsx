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

export default function WinningModal ({
	open,
	setOpen,
	setGameId,
	playerNumber,
	winner,
	mode
}: {
	open: boolean,
	setOpen: Dispatch<SetStateAction<boolean>>,
	setGameId: Dispatch<SetStateAction<number>>,
	playerNumber: number,
	winner: number,
	mode: string
}) {
	debugger;
	if (mode === 'ai') playerNumber = 1;
	if (mode === 'local') playerNumber = playerNumber === 1 ? 2 : 1;
	const message: [string, string] = ['', ''];
	if (winner === playerNumber) {
		message[0] = 'Félicitations ';
		message[1] = 'Vous avez gagné la partie.';
	} else {
		message[0] = 'Dommage '
		message[1] = 'Vous avez perdu.'
	}
	function playAgain (event: React.MouseEvent<HTMLButtonElement>) {
		event.preventDefault();
		setGameId(prev => prev + 1);
		setOpen(false);
	}

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>{message[0]} joueur {playerNumber}.</DialogTitle>
					<DialogDescription>
						{message[1]}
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
