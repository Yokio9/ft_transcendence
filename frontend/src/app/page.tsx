//import Image from "next/image";
import Button from "../components/Button";

export default function App() {
	return (
		<div>
			<div className="flex flex-col min-h-full items-center justify-center gap-y-10">
				<Button text="Joue en ligne"/>
				<Button text="Joue en local"/>
				<Button text="Joue contre une IA"/>
			</div>
		</div>
	);
}
