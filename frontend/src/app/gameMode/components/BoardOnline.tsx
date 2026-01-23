import React from "react";

type BoardProps = {
  player: string;
  setPlayer: (player: string) => void;
  board: number[][];
  setBoard: (board: number[][]) => void;
  win: number;
  setWin: (win: number) => void;
  playerNumber: number;
  setPlayerNumber: (num: number) => void;
  theme: string;
  mode: string;
  onMove: (col: number) => void;
};


export default function Board({
  player,
  board,
  win,
  playerNumber,
  onMove,
}: BoardProps) {
  return (


	
  );
}