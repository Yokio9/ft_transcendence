import { useState, useRef, useEffect } from "react";

type ChatMessage = {
	message: string;
	sender: string;
	id: string;
}

type ChatInputProps = {
	chatMessages: ChatMessage[];
	setChatMessages: (messages: ChatMessage[]) => void;
	onActivate: () => void;
}

function ChatInput({ chatMessages, setChatMessages, onActivate }: ChatInputProps) {
	const [inputText, setInputText] = useState('');

	function saveInputText(event: React.ChangeEvent<HTMLInputElement>) {
		setInputText(event.target.value);
	}

	async function sendMessage() {
		if (!inputText)
			return;
		const newChatMessages = [
			...chatMessages,
			{
				message: inputText,
				sender: 'Joueur 1',
				id: crypto.randomUUID()
			}
		];

		setChatMessages(newChatMessages);
		setInputText('');
		onActivate();
	}

	function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
		if (event.key === 'Enter')
			sendMessage();
		else if (event.key === 'Escape')
			setInputText('');
	}

	return (
		<div className="flex bg-black/50 px-2 pb-1 gap-5 border border-gray-600 rounded">
			<input
				placeholder="Envoyez un message"
				onChange={saveInputText}
				value={inputText}
				maxLength={500}
				onKeyDown={handleKeyDown}
				className="flex-1 bg-transparent text-white placeholder-white/70 outline-none"
				onFocus={onActivate}
			/>
			<button className="font-bold text-2xl mr-4 text-white"
				onClick={sendMessage}
			>↲</button>
		</div>
	);
}

function ChatMessage({ sender, message }: { sender: string, message: string }) {
	if (message === ': ')
		return;

	return (
		<div className="break-all whitespace-pre-wrap flex text-white">
			<div className="text-yellow-400">
				{sender}
			</div>
			{message}
		</div>
	);
}

function ChatMessages({ chatMessages }: { chatMessages: ChatMessage[] }) {
	return (
		<div className="px-2 pt-1">
			{chatMessages.map((chatMessage) => {
				return (
					<ChatMessage
						sender={chatMessage.sender}
						message={': ' + chatMessage.message}
						key={chatMessage.id}
					/>
				);
			})}
		</div>
	);
}

export default function Chat () {
	const timerRef = useRef<NodeJS.Timeout | null>(null);
	const messagesRef = useRef<HTMLDivElement>(null);
	const [chatMessages, setChatMessages] = useState([{
		message: '',
		sender: '',
		id: ''
	}]);
	const [active, setActive] = useState(false);

	const activateChat = () => {
		setActive(true);
		if (timerRef.current) {
			clearTimeout(timerRef.current);
		}
		timerRef.current = setTimeout(() => {
			setActive(false);
		}, 20000);
	};

	useEffect(() => {
		const containerElem = messagesRef.current;
		if (containerElem) {
			containerElem.scrollTop = containerElem.scrollHeight;
		}
	}, [chatMessages]);

	const chatStyle = `flex flex-col h-52 max-h-52
		[@media(width>=1088px)]:max-h-[50vh] [@media(width>=1088px)]:h-[50vh] w-[28rem]`;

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
					<ChatMessages chatMessages={chatMessages} />
				</div>
				<ChatInput
					chatMessages={chatMessages}
					setChatMessages={setChatMessages}
					onActivate={activateChat}
				/>
			</div>
		</div>
	)
}
