export default function LifetimeScore() {
	return (
		<div className="flex justify-between gap-x-10 p-3 flex-wrap bg-white/60 backdrop-blur-md rounded-lg">
			<div>
				<p className="text-gray-500 text-sm font-semibold">Victoires</p>
				<p className="font-bold text-gray-900">15V</p>
			</div>
			<div>
				<p className="text-gray-500 text-sm font-semibold">Défaites</p>
				<p className="font-bold text-gray-900">5D</p>
			</div>
			<div>
				<p className="text-gray-500 text-sm font-semibold">Taux de victoire</p>
				<p className="font-bold text-gray-900">75%</p>
			</div>
			<div className="flex gap-x-10">
				<div>
					<p className="text-gray-500 text-sm font-semibold">Parties jouées</p>
					<p className="font-bold text-gray-900">20</p>
				</div>
				<div>
					<p className="text-gray-500 text-sm font-semibold">Série</p>
					<p className="font-bold text-gray-900">1</p>
				</div>
			</div>
		</div>
	);
};