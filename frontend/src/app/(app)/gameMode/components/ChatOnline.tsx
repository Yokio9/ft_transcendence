'use client'

import { useState, useRef, useEffect } from "react";
import { useAuth } from "@/src/hooks";
import { getSocket } from "../../../../lib/socket";

type ChatMessage = {
	id: string;
	sender: string;
	username?: string;
	message: string;
};

type ChatOnlineProps = {
	gameId: string | null;
	playerNumber: number;
};

export default function ChatOnline({ gameId, playerNumber }: ChatOnlineProps) {
	const { user } = useAuth();

	const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
	const [isTyping, setIsTyping] = useState(false);
	const [active, setActive] = useState(false);
	const messagesRef = useRef<HTMLDivElement>(null);
	const timerRef = useRef<NodeJS.Timeout | null>(null);
	const [inputText, setInputText] = useState('');

	const socket = getSocket();

	const deactivateChat = () => {
		if (timerRef.current) clearTimeout(timerRef.current);
		timerRef.current = setTimeout(() => setActive(false), 10000);
	};

	const sendMessage = () => {
		if (!inputText.trim() || !gameId) return;

		const newMessage: ChatMessage = {
			id: `${user.id}-${Date.now()}`,
			sender: user.id,
			username: user.username,
			message: inputText,
		};

		setChatMessages([...chatMessages, newMessage]);
		setInputText('');
		setActive(true);

		socket?.emit('chat:message', { gameId, message: inputText });
	};

	const handleFocus = () => {
		setActive(true);
		if (gameId) socket?.emit('chat:typing', { gameId, isTyping: true });
	};

	const buttonRef = useRef<HTMLButtonElement>(null);

	const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
		if (e.relatedTarget === buttonRef.current) return;
		deactivateChat();
		if (gameId) socket?.emit('chat:typing', { gameId, isTyping: false });
	};

	const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (e.key === 'Enter') sendMessage();
		else if (e.key === 'Escape') setInputText('');
	};

	useEffect(() => {
		const container = messagesRef.current;
		if (container) container.scrollTop = container.scrollHeight;
	}, [chatMessages, isTyping]);

	useEffect(() => {
		if (!socket || !gameId) return;

		socket.emit('chat:join', gameId);

		const handleIncoming = (data: { from: string; username?: string, message: string }) => {
			setActive(true);
			setChatMessages((prev) => [
				...prev,
				{ id: `${data.from}-${Date.now()}`, sender: data.from, username: data.username, message: data.message },
			]);
		};

		const handleTyping = (data: { userId: string; isTyping: boolean }) => {
			setIsTyping(data.isTyping);
		};

		socket.on('chat:message', handleIncoming);
		socket.on('chat:typing', handleTyping);

		return () => {
			socket.emit('chat:leave', gameId);
			socket.off('chat:message', handleIncoming);
			socket.off('chat:typing', handleTyping);
		};
	}, [gameId, socket]);

	const chatStyle = `
		flex flex-col h-52 max-h-52
		[@media(width>=1088px)]:max-h-[50vh] [@media(width>=1088px)]:h-[50vh] w-[28rem]
		[@media(width<=400px)]:h-36 [@media(width<=400px)]:max-h-36
		[@media(width<=400px)]:w-72`;

	return (
		<div className={`${chatStyle} relative overflow-hidden rounded-lg ${active ? 'border border-gray-600' : ''}`}>
			<video
				className={`absolute inset-0 w-full h-full object-cover transition-opacity ${active ? 'opacity-100' : 'opacity-0'}`}
				src="/shared/video/background-chat.mp4"
				autoPlay
				loop
				muted
				playsInline
			/>
			<div className={`absolute inset-0 bg-black/40 transition-opacity ${active ? 'opacity-100' : 'opacity-0'}`} />
			<div className="relative flex flex-col h-full min-h-0">
				<div className={`flex-1 min-h-0 overflow-y-auto transition-opacity ${active ? 'opacity-100' : 'opacity-0'}`} ref={messagesRef}>
					{chatMessages.map((msg) => (
						<p key={msg.id} className="break-all px-2 text-white">
							<span className="text-yellow-400">{msg.username}</span>
							<span>{` : ${msg.message}`}</span>
						</p>
					))}
					{isTyping && <div className="text-gray-400 italic px-2">Votre adversaire écrit...</div>}
				</div>

				<div className="flex bg-black/50 px-2 pb-1 gap-5 border border-gray-600 rounded">
				<input
					placeholder="Envoyez un message"
					value={inputText}
					maxLength={500}
					onChange={(e) => setInputText(e.target.value)}
						onKeyDown={handleKeyDown}
						onFocus={handleFocus}
						onBlur={handleBlur}
						className="flex-1 bg-transparent text-white placeholder-white/70 outline-none"
					/>
					<button
						className="font-bold text-2xl mr-4 text-white"
						ref={buttonRef}
						onClick={sendMessage}>↲</button>
				</div>
			</div>
		</div>
	);
}
