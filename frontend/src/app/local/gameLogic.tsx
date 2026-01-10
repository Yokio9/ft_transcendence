import { Dispatch, SetStateAction } from "react";

export function addColor(
	colors: string[],
	setColors: Dispatch<SetStateAction<string[]>>,
	player: string,
	setPlayer?: Dispatch<SetStateAction<string>>,
	board?: number[][],
	setBoard?: Dispatch<SetStateAction<number[][]>>,
	line?: number
) {
	const player1 = 'bg-red-600';
	const player2 = 'bg-yellow-300';

	if (colors.length === 6)
		return;
	setColors([
		...colors, player
	])
	const copy = board?.map(row => [...row]) ?? [];
	if (player == player1)
	{
		copy[colors.length][line ?? 0] = 1;
		setPlayer?.(player2);
	}
	else
	{
		copy[colors.length][line ?? 0] = 2;
		setPlayer?.(player1);
	}
	setBoard?.(copy);

	console.log();
	console.log(copy[5]);
	console.log(copy[4]);
	console.log(copy[3]);
	console.log(copy[2]);
	console.log(copy[1]);
	console.log(copy[0]);
}