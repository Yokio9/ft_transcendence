type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
	label: string;
	passwordForgotten?: boolean;
	variant?: "dark" | "light";
};

export default function Input({
	label,
	passwordForgotten = false,
	variant = "dark",
	...props
}: InputProps) {
	const isDark = variant === "dark";
	return (
		<div>
			<div className="flex items-center justify-between">
				<label htmlFor={props.id} className={`block text-base font-extrabold ${isDark ? "text-gray-100" : "text-gray-900 drop-shadow-[0_0_3px_rgba(255,255,255,0.8)]"}`}>
					{label}
				</label>
				{passwordForgotten && (
					<div className="text-sm">
							<a href="#" className={`font-semibold ${isDark ? "text-indigo-400 hover:text-indigo-300" : "text-indigo-600 hover:text-indigo-500"}`}>
									Mot de passe oublié ?
							</a>
					</div>
				)}
			</div>
			<div className="mt-2">
				<input
					{...props}
					required
					className={`block w-full rounded-md px-3 py-1.5 text-base outline-1 -outline-offset-1 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6 ${
						isDark
							? "bg-white/5 text-white outline-white/10 placeholder:text-gray-500"
							: "bg-white/70 text-gray-900 outline-gray-300 placeholder:text-gray-400"
					}`}
				/>
			</div>
		</div>
	)
}