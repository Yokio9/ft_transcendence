import { Button } from "@/components/ui/button"
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from "@/components/ui/dialog"
import LifetimeScore from "@/src/components/LifetimeScore"

export function ScoreModal({ opponentId }: { opponentId: string | null }) {
	return (
		<div>
			<Dialog>
				<DialogTrigger asChild>
					<Button
					className="border border-cyan-900 hover:cursor-pointer flex"
					variant="outline"
					size='lg'>
						Voir les statistiques de l&#39;adversaire
					</Button>
				</DialogTrigger>
				<DialogContent>
					<DialogHeader>
						<DialogTitle className="text-center">Bilan des performances</DialogTitle>
						<DialogDescription className="text-center">
							Score cumulé sur l&#39;ensemble des matchs.
						</DialogDescription>
					</DialogHeader>
					<div className="text-white border rounded-lg overflow-y-auto max-h-130">
						<LifetimeScore userId={opponentId ?? ""} />
					</div>
				</DialogContent>
			</Dialog>
		</div>
	)
}
