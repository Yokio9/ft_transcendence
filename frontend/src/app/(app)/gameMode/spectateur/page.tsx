'use client'
import { useEffect, useState } from "react";
import { useTheme } from "@/src/context/ThemeContext";
import { useAudio } from "@/src/context/AudioContext";
import { useSocket } from '@/src/context/SocketContext';
import VideoBackground from "../../../../components/VideoBackground";
import { getSocket } from "../../../../lib/socket";
import { useRouter } from "next/navigation";

type GameInfo = {
  gameId: string;
};

export default function Spectate() {
  const { theme } = useTheme();
  const { playSound } = useAudio();
  const socket = useSocket();
  const router = useRouter();

  const [gamesList, setGamesList] = useState<GameInfo[]>([]);
  const [loaded, setLoaded] = useState(false);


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
  }, [playSound]);
	

  const handleWatch = (gameId: string) => {
    router.push(`/gameMode/spectateur/${gameId}`);
  };

  const handleRefresh = () => {
    const socket = getSocket();
    socket.emit('game:list-games');
  };

  return (
    <>
      <VideoBackground src={`/${theme}/ligne/videos/background.mp4`} />

      <div className="flex flex-col items-center justify-center h-[73vh] gap-6">
        <h1 className="text-3xl font-bold text-white bg-black/50 px-6 py-3 rounded-lg">
          Mode Spectateur
        </h1>

        {loaded && gamesList.length === 0 && (
          <p className="text-white text-xl bg-black/50 px-4 py-2 rounded-lg">
            Aucune partie en cours pour le moment.
          </p>
        )}

        <div className="flex flex-col gap-3 w-96">
          {gamesList.map((game) => (
            <button
              key={game.gameId}
              onClick={() => handleWatch(game.gameId)}
              className="bg-white/90 text-black px-6 py-4 rounded-lg hover:bg-white
                         text-lg font-semibold shadow-lg"
            >
              Regarder la partie : {game.gameId.slice(-6)}
            </button>
          ))}
        </div>

        <button
          onClick={handleRefresh}
          className="border-2 border-gray-200 bg-white rounded-xl text-lg py-3 px-8 whitespace-nowrap text-center shadow-lg cursor-pointer outline-yellow-200 hover:outline-2"
        >
          Rafraîchir la liste
        </button>
      </div>
    </>
  );

}