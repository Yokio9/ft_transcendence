type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
	label: string;
	passwordForgotten?: boolean;
};

export default function Input({
	label,
	passwordForgotten = false,
	...props
}: InputProps) {
	return (
		<div>
			<div className="flex items-center justify-between">
				<label htmlFor={props.id} className="block text-sm/6 font-medium text-gray-100">
					{label}
				</label>
				{passwordForgotten && (
					<div className="text-sm">
							<a href="#" className="font-semibold text-indigo-400 hover:text-indigo-300">
									Mot de passe oublié ?
							</a>
					</div>
				)}
			</div>
			<div className="mt-2">
				<input
					{...props}
					required
					className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
				/>
			</div>
		</div>
	)
}