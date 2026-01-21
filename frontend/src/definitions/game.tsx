export const gameDefinitions = {
	ROW_COUNT: 6,
	COL_COUNT: 7,
	WINDOW_LENGTH: 4,
	EMPTY: 0,
	PLAYER_ONE_NBR: 1,
	PLAYER_TWO_NBR: 2,
	PLAYER_ONE_COLOR: 'bg-red-600',
	PLAYER_TWO_COLOR: 'bg-yellow-300'
} as const;

export type gameDefinitions = typeof gameDefinitions[keyof typeof gameDefinitions];

export const {
	ROW_COUNT,
	COL_COUNT,
	WINDOW_LENGTH,
	EMPTY,
	PLAYER_ONE_NBR,
	PLAYER_TWO_NBR,
	PLAYER_ONE_COLOR,
	PLAYER_TWO_COLOR
} = gameDefinitions;

export type Move = {
	col: number,
	score: number
}

export type Difficulty = 'easy' | 'medium' | 'hard' | 'expert';

interface DifficultyConfig {
	depth: number;
	topN: number;
}

export const DifficultySettings: Record<Difficulty, DifficultyConfig> = {
	easy: {
		depth: 2,
		topN: 5
	},
	medium: {
		depth: 4,
		topN: 3
	},
	hard: {
		depth: 7,
		topN: 2
	},
	expert: {
		depth: 5,
		topN: 1
	}
};
