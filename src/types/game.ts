export const BOARD_COLUMNS = 7
export const BOARD_ROWS = 6

// hide/bomb...
export type Cell = {
    bomb: boolean
}

export type GameStatus = 'playing' | 'won' | 'loss'

export type Board = Cell[][]

export interface GameState {
    board: Board
    status: GameStatus
}