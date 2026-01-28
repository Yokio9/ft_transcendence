type InputProps = {
	type: string;
	label: string;
	autocomplete: string;
	placeholder: string;
	signin?: boolean;
};

export default function Input({
	type,
	label,
	autocomplete,
	placeholder,
	signin = false,
}: InputProps) {
	return (
		<div>
			<div className="flex items-center justify-between">
				<label htmlFor={type} className="block text-sm/6 font-medium text-gray-100">
					{label}
				</label>
				{signin && (
					<div className="text-sm">
							<a href="#" className="font-semibold text-indigo-400 hover:text-indigo-300">
									Mot de passe oublié ?
							</a>
					</div>
				)}
			</div>
			<div className="mt-2">
				<input
					id={type}
					name={type}
					type={type}
					required
					autoComplete={autocomplete}
					placeholder={placeholder}
					className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
				/>
			</div>
		</div>
	)
}