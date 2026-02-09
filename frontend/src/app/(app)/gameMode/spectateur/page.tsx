'use client'
import { useEffect, useState } from "react";
import { useTheme } from "@/src/context/ThemeContext";
import VideoBackground from "../../../../components/VideoBackground";
import { getSocket } from "../../../../lib/socket";
import { useRouter } from "next/navigation";

type GameInfo = {
  gameId: string;
};

export default function Spectate() {


  useEffect(() => {

    if (!socket.connected)
        socket.connect();

    socket.emit('game:list-games');

    socket.on('game:games-list', (list: GameInfo[]) => {
      setGamesList(list);
      setLoaded(true);
    });

    return () => {
      socket.off('game:games-list');
    };
  }, []);
	
}