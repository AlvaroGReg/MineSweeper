import { BOARD_COLUMNS, BOARD_ROWS, BOMBS_QTY, type Board, type GameState } from './types/gameTypes.ts'

let remainingBombs = BOMBS_QTY

export function createGame(): GameState {
    return {
        board: createBoard(),
        status: 'playing',
    }
}

export function printBoard(game: GameState) {
    const frame = document.getElementById('game-frame')
    if (!frame) return
    game.board.forEach((col, i) => {
        const colNode: HTMLDivElement = document.createElement('div')
        colNode.className = 'frame-col'

        col.forEach((cell, n) => {
            const cellNode: HTMLDivElement = document.createElement('div')
            cellNode.id = `cell-${i}-${n}`
            cellNode.className = `cell`
            colNode.append(cellNode)
        })
        frame.append(colNode)
    });
}

function createBoard(): Board {
    remainingBombs = BOMBS_QTY
    const board: Board = Array.from({ length: BOARD_ROWS }, () =>
        Array.from({ length: BOARD_COLUMNS }, () => (
            {
                hidden: true,
                bomb: isBomb()
            })
        )
    )
    return board
}

function isBomb(): boolean {
    const random = Math.random() < 0.5;
    return random
}