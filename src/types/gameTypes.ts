export const BOARD_COLUMNS = 9
export const BOARD_ROWS = 9
export const BOMBS_QTY = 10

export type Cell = {
    bomb: boolean
    hidden: boolean
}

export type GameStatus = 'playing' | 'won' | 'loss'

export type Board = Cell[][]

export interface GameState {
    board: Board
    status: GameStatus
}