export default function LifetimeScore() {
	return (
		<div className="flex justify-between gap-x-10 p-3 bg-neutral-500 flex-wrap">
			<div>
				<p className="text-gray-300">Victoires</p>
				<p>15V</p>
			</div>
			<div>
				<p className="text-gray-300">Défaites</p>
				<p>5D</p>
			</div>
			<div>
				<p className="text-gray-300">Taux de victoire</p>
				<p>75%</p>
			</div>
			<div className="flex gap-x-10">
				<div>
					<p className="text-gray-300">Parties jouées</p>
					<p>20</p>
				</div>
				<div>
					<p className="text-gray-300">Série</p>
					<p>1</p>
				</div>
			</div>
		</div>
	);
};