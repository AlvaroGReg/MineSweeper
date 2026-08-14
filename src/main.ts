import './style.css'
import { createGame, printBoard } from './newGame.ts'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<div id="game-frame" class="game-frame">
</div>
`
printBoard(createGame())
