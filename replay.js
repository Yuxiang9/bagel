const panel = document.getElementById('example')
const back = panel.querySelector('.prev')
const next = panel.querySelector('.next')
const title = panel.querySelector('#step')
const text = panel.querySelector('#story')
const frames = [
  [title.textContent, text.textContent, next.textContent],
  ['2 of 3 · Missing feedback', 'The bot remembers asking for the move, but the rejection is missing. It tries the same diagonal again.', 'Replay with the result saved'],
  ['3 of 3 · After the fix', 'The bot now sees the rejection alongside its request. It moves the rook two squares up instead. The tool accepts the move.', 'Replay from the start'],
]
let index = 0
function render(i) {
  index = i
  const frame = frames[index]
  title.textContent = frame[0]
  text.textContent = frame[1]
  next.textContent = frame[2]
  panel.dataset.frame = String(index)
  if (index === 0 && document.activeElement === back) next.focus({preventScroll:true})
  back.disabled = index === 0
}
back.addEventListener('click', () => render(Math.max(index - 1, 0)))
next.addEventListener('click', () => render((index + 1) % frames.length))
panel.querySelector('.controls').hidden = false
