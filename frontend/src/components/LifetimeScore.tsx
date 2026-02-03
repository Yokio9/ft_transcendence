export default function LifetimeScore() {
	return (
		<div className="flex justify-between gap-10 p-3 bg-neutral-500">
			<div className="flex flex-col justify-between">
				<p className="text-gray-300">Win / Loss</p>
				<p>15W 5L</p>
			</div>
			<div>
				<p className="text-gray-300">Win rate</p>
				<p>75%</p>
			</div>
			<div>
				<p className="text-gray-300">Games played</p>
				<p>20</p>
			</div>
			<div>
				<p className="text-gray-300">Streak</p>
				<p>1</p>
			</div>
		</div>
	);
};