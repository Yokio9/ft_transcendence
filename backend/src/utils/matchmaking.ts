interface WaitingPlayer {
  userId: string;
  timestamp: number;
}

const waitingPlayers: WaitingPlayer[] = [];

export const addPlayerToQueue = (userId: string): void => {
  if (!waitingPlayers.some(p => p.userId === userId)) {
    waitingPlayers.push({ userId, timestamp: Date.now() });
  }
};

export const removePlayerFromQueue = (userId: string): void => {
  const index = waitingPlayers.findIndex(p => p.userId === userId);
  if (index !== -1) {
    waitingPlayers.splice(index, 1);
  }
};

export const findMatch = (currentUserId: string): string | undefined => {
  const opponent = waitingPlayers.find(p => p.userId !== currentUserId);
  if (opponent) {
    removePlayerFromQueue(opponent.userId);
    return opponent.userId;
  }
  return undefined;
};
