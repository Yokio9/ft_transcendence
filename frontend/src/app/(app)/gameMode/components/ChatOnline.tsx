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
	}, [chatMessages]);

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

	const messagesStyle = `border border-black ${active ? 'bg-gray-300' : 'invisible'} flex-col w-full gap-2 overflow-y-auto`;
	const chatStyle = `
		flex flex-col h-44
		[@media(width>=1088px)]:h-9/12 w-96
		[@media(width<=400px)]:h-32
		[@media(width<=400px)]:w-60`;

	return (
		<div className={chatStyle}>
			<div className={`${messagesStyle} flex flex-1`} ref={messagesRef}>
				{chatMessages.map((msg) => (
					<div key={msg.id} className="break-all whitespace-pre-wrap flex px-2">
						<div className="text-yellow-800">{msg.username}</div>
						{`: ${msg.message}`}
					</div>
				))}
				{isTyping && <div className="text-gray-600 italic px-2">Votre adversaire écrit...</div>}
			</div>

			<div className="flex bg-gray-500 px-2 pb-1 gap-5 border border-black">
				<input
					placeholder="Envoyez un message à un ami"
					value={inputText}
					onChange={(e) => setInputText(e.target.value)}
					onKeyDown={handleKeyDown}
					onFocus={handleFocus}
					onBlur={handleBlur}
					className="flex-1"
				/>
				<button
					className="font-bold text-2xl mr-4"
					ref={buttonRef}
					onClick={sendMessage}>↲</button>
			</div>
		</div>
	);
}
