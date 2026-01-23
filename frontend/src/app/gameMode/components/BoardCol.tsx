'use client'
import { useState } from "react";
import Circle from "./Circle"
import { addColor } from "@/src/gameLogic/updateBoard";
import { Dispatch, SetStateAction } from "react"
import { PLAYER_ONE_COLOR, PLAYER_TWO_COLOR, PLAYER_TWO_NBR } from "../../../definitions/game";

export default function BoardCol ({
	player,
	win,
	colors,
	setColors,
	index,
	playerNumber,
	setLine,
	setCol,
	mode
} : {
	player: string,
	win: number,
	index: number,
	playerNumber: number
	colors: string[],
	setColors: Dispatch<SetStateAction<string[][]>>,
	setCol: Dispatch<SetStateAction<number>>
	setLine: Dispatch<SetStateAction<number>>,
	mode: string
}) {


    const getColor = (row: number) => {
        const cell = board?.[row]?.[index];
        if (cell === 1) return PLAYER_ONE_COLOR;
        if (cell === 2) return PLAYER_TWO_COLOR;
        return '';
    };

    const showColor = (idx: number) => {
        if (onMove) 
            return getColor(idx);
        else
            return colors[idx];
    };

    function handleClick() {
        if (onMove) {
            onMove(index);
            return;
        }
        if (win)
            return;
        if (playerNumber === PLAYER_TWO_NBR && mode === 'ai')
            return;
        addColor(player, index, colors, setColors, setLine, setCol);
    }

	return (
		<div onClick={handleClick} className="flex flex-col gap-4">
            <Circle color={showColor(5)}/>
            <Circle color={showColor(4)}/>
            <Circle color={showColor(3)}/>
            <Circle color={showColor(2)}/>
            <Circle color={showColor(1)}/>
            <Circle color={showColor(0)}/>
		</div>
	)
}