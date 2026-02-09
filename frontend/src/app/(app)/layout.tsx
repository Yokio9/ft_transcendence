import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { ThemeProvider } from "../../context/ThemeContext";
import { AudioProvider } from "../../context/AudioContext";

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<ThemeProvider>
			<AudioProvider>
				<div className="flex flex-col min-h-screen mx-auto bg-white/0">
					<Header />
					<main className="flex-1 flex items-center justify-center">
						{children}
					</main>
					<Footer />
				</div>
			</AudioProvider>
		</ThemeProvider>
	);
}
