import { useState } from "react"

interface ChatMessage {
	message: string;
	sender: string;
	id: string;
}

interface ChatInputProps {
	chatMessages: ChatMessage[];
	setChatMessages: (messages: ChatMessage[]) => void;
}

function ChatInput({ chatMessages, setChatMessages }: ChatInputProps) {
	const [inputText, setInputText] = useState('');

	function saveInputText(event: React.ChangeEvent<HTMLInputElement>) {
		setInputText(event.target.value);
	}

	async function sendMessage() {
		if (!inputText)
			return ;
		const newChatMessages = [
			...chatMessages,
			{
				message: inputText,
				sender: 'user',
				id: crypto.randomUUID()
			}
		];

		setChatMessages(newChatMessages);
		setInputText('');
	}

	function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
		if (event.key === 'Enter')
			sendMessage();
		else if (event.key === 'Escape')
		setInputText('');
	}

	return (
		<div className="flex bg-gray-500 px-2 pb-1 gap-5">
			<input
				placeholder="Send a message to a friend"
				onChange={saveInputText}
				value={inputText}
				onKeyDown={handleKeyDown}
				className="flex-1"
			/>
			<button
				onClick={sendMessage}
			>Send</button>
		</div>
	);
}

interface ChatMessageProps {
	message: string;
}

function ChatMessage({ message }: ChatMessageProps) {

	return (
		<div className="break-all whitespace-pre-wrap">
			{message}
		</div>
	);
}

interface ChatMessagesProps {
	chatMessages: ChatMessage[];
}

function ChatMessages({ chatMessages }: ChatMessagesProps) {
	return (
		<div className="px-2 pt-1">
			{chatMessages.map((chatMessage) => {
				return (
					<ChatMessage
						message={chatMessage.message}
						key={chatMessage.id}
					/>
				);
			})}
		</div>
	);
}


export default function Chat () {
	const [chatMessages, setChatMessages] = useState([{
					message: 'hello wanna play',
					sender: 'user',
					id: 'id1'
				}, {
					message: 'hey sure! who starts ?',
					sender: 'friend',
					id: 'id2'
				}, {
					message: 'you can start ;)',
					sender: 'user',
					id: 'id3'
				}, {
					message: 'prepare to lose :P',
					sender: 'friend',
					id: 'id4'
				}]);

	return (
		<div className="border
		border-black
		bg-gray-300
		flex
		flex-col
		xl:w-90
		lg:w-180
		md:w-140
		sm:w-110
		w-90
		max-h-35
		gap-2">
			<div className="flex-1 overflow-y-auto">
				<ChatMessages
					chatMessages={chatMessages}
				/>
			</div>
			<ChatInput
				chatMessages={chatMessages}
				setChatMessages={setChatMessages}
			/>
		</div>
	)
}