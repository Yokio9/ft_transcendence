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
		<div className="flex bg-gray-500 px-2 pb-1 gap-5 border border-black">
			<input
				placeholder="Envoyez un message à un ami"
				onChange={saveInputText}
				value={inputText}
				onKeyDown={handleKeyDown}
				className="flex-1"
				onFocus={onActivate}
			/>
			<button className="font-bold text-2xl mr-4"
				onClick={sendMessage}
			>↲</button>
		</div>
	);
}

function ChatMessage({ sender, message }: { sender: string, message: string }) {
	if (message === ': ')
		return;

	return (
		<div className="break-all whitespace-pre-wrap flex">
			<div className="text-yellow-800">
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

	const bg = active ? 'bg-gray-300' : 'invisible';

	const messagesStyle = `border border-black ${bg}
		flex-col w-full gap-2 overflow-y-auto`;
	const chatStyle = `flex flex-col h-44
		[@media(width>=1088px)]:h-8/12 w-96`;

	return (
		<div className={chatStyle}>
			<div className={`${bg} ${messagesStyle} flex flex-1`} ref={messagesRef}>
				<ChatMessages
					chatMessages={chatMessages}
				/>
			</div>
			<ChatInput
				chatMessages={chatMessages}
				setChatMessages={setChatMessages}
				onActivate={activateChat}
			/>
		</div>
	)
}
