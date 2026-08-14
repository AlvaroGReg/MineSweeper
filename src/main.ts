import './style.css'
import { BOARD_COLUMNS, BOARD_ROWS } from './types/game.ts'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<div id="game-frame" class="game-frame">
    ${getCols()}
</div>
`

function getCols(): string {
    let cols: string = ``
    for (var n = 0; n < BOARD_COLUMNS; n++)
    {
        const col = `<div id="col-${n}" class="frame-col">${getCells()}</div>`
        cols = cols + col
    }

    return cols
}

function getCells(): string {
    let cells: string = ``
    for (var n = 0; n < BOARD_ROWS; n++)
    {
        const cell = `<div id="cell-${n}" class="cell">C</div>`
        cells = cells + cell
    }
    return cells
}
