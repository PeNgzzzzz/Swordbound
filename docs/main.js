const one = (query, root = document) => root.querySelector(query)
const all = (query, root = document) => Array.from(root.querySelectorAll(query))
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const menu = one('.mobile')

document.addEventListener('click', event => {
  if (!event.target.closest('.mobile summary')) menu.open = false
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false
    one('summary', menu).focus()
  }
})

// Radios keep the two roofs usable without a script. Load only the visible preview.
const previews = all('.snippet video')
const climb = one('.climb')
const player = one('.theater')
let visible = false
let manual = false
let stopped = false
function synchronizePreviews() {
  const active = one('.climb input:checked').value
  previews.forEach(video => {
    const selected = video.closest('.example').classList.contains(active)
    if (!visible || !selected || stopped || document.hidden || player.open ||
        (!manual && (reduced.matches || navigator.connection?.saveData))) {
      video.pause()
    } else {
      video.play().catch(() => {})
    }
  })
}
previews.forEach(video => {
  const toggle = video.nextElementSibling
  const refresh = () => {
    toggle.setAttribute('aria-label', video.paused ? toggle.dataset.play : toggle.dataset.pause)
    one('use', toggle).setAttribute('href', video.paused ? '#i-play' : '#i-pause')
  }
  toggle.hidden = false
  toggle.addEventListener('click', () => {
    stopped = !video.paused
    manual = true
    synchronizePreviews()
  })
  video.addEventListener('play', refresh)
  video.addEventListener('pause', refresh)
  video.addEventListener('error', () => { toggle.hidden = true })
})
climb.addEventListener('change', synchronizePreviews)
document.addEventListener('visibilitychange', synchronizePreviews)
reduced.addEventListener('change', () => {
  manual = false
  synchronizePreviews()
})
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    synchronizePreviews()
  }, {threshold: .1}).observe(climb)
} else {
  visible = true
  synchronizePreviews()
}

// The original stills keep their order and links on touch screens and with the keyboard.
const roll = one('.sequence')
const steps = all('li', roll)
const progress = one('.meter div')
const [back, forward] = all('.arrows button')
function advance(dir) {
  const stride = steps[1].offsetLeft - steps[0].offsetLeft
  const target = Math.round(roll.scrollLeft / stride) + dir
  roll.scrollTo({left: Math.max(0, target * stride), behavior: reduced.matches ? 'instant' : 'smooth'})
}
function updateRoll() {
  const limit = roll.scrollWidth - roll.clientWidth
  back.disabled = roll.scrollLeft < 2
  forward.disabled = roll.scrollLeft > limit - 2
  one('.arrows').hidden = limit < 2
  progress.style.width = 100 * roll.clientWidth / roll.scrollWidth + '%'
  progress.style.transform = 'translateX(' + 100 * roll.scrollLeft / roll.clientWidth + '%)'
}
back.addEventListener('click', () => advance(-1))
forward.addEventListener('click', () => advance(1))
roll.addEventListener('scroll', updateRoll, {passive: true})
window.addEventListener('resize', updateRoll)
updateRoll()
let drag = null
let moved = false
roll.addEventListener('dragstart', event => event.preventDefault())
roll.addEventListener('pointerdown', event => {
  moved = false
  if (event.pointerType === 'mouse' && event.button === 0) {
    drag = {x: event.clientX, start: roll.scrollLeft}
  }
})
roll.addEventListener('pointermove', event => {
  if (!drag) return
  if (!event.buttons) return release()
  if (!moved && Math.abs(event.clientX - drag.x) < 7) return
  if (!moved) {
    roll.setPointerCapture(event.pointerId)
    roll.parentElement.classList.add('drag')
    moved = true
  }
  roll.scrollLeft = drag.start + drag.x - event.clientX
})
function release() {
  drag = null
  roll.parentElement.classList.remove('drag')
}
roll.addEventListener('click', event => {
  if (moved && event.detail) {
    event.preventDefault()
    event.stopPropagation()
    moved = false
  }
}, true)
window.addEventListener('pointerup', release)
window.addEventListener('pointercancel', release)
window.addEventListener('blur', release)

// Both takes are 480 frames at 30 fps. Match changes of view to the action, not the timestamp.
const film = one('#movie')
const views = all('[data-clip]', player)
const roofs = all('[data-roof]', player)
const marks = all('[data-moment]', player)
const cuts = [[[93,110,129],[302,327,340]], [[56,104,160],[301,350,417]]]
const starts = [[0,277],[0,240]]
const fps = 30
const last = 479
const clamp = n => Math.max(0, Math.min(last, n))
const frame = () => clamp(Math.floor(film.currentTime * fps + .001))
const roof = n => n >= starts[view][1] ? 1 : 0
let view = 0
let pending = null
let request = 0
let trigger = null
function redraw(n = pending ?? frame()) {
  const selected = roof(n)
  one('output', player).textContent = (n + 1) + ' / ' + (last + 1)
  one('.prev', player).disabled = n === 0
  one('.next', player).disabled = n === last
  views.forEach((button, i) => button.setAttribute('aria-pressed', String(i === view)))
  roofs.forEach((button, i) => button.setAttribute('aria-pressed', String(i === selected)))
  marks.forEach((button, i) => button.setAttribute('aria-pressed', String(n === cuts[view][selected][i])))
}
function applyPosition() {
  // A paused, newly selected camera may have metadata before it can display a frame.
  if (pending === null || film.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return
  film.currentTime = (pending + .1) / fps
  pending = null
}
function jump(n) {
  film.pause()
  pending = clamp(n)
  redraw(pending)
  applyPosition()
}
function toggleFilm() {
  if (film.paused) film.play().catch(() => {})
  else film.pause()
}
function choose(next, start, play) {
  const id = ++request
  view = next
  const item = views[view].dataset
  const url = new URL(item.clip, document.baseURI).href
  film.pause()
  one('.issue', player).hidden = true
  one('.rate', player).textContent = item.note
  one('.file', player).href = url
  if (film.src !== url || film.error) {
    film.preload = 'auto'
    film.poster = item.poster
    film.src = url
    film.load()
  }
  pending = start
  redraw()
  applyPosition()
  if (play) {
    film.play().catch(err => {
      if (request === id && err.name === 'NotSupportedError') one('.issue', player).hidden = false
    })
  }
}
all('[data-watch]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !player.showModal) return
    event.preventDefault()
    trigger = link
    player.showModal()
    synchronizePreviews()
    choose(Number(link.dataset.watch), Number(link.dataset.frame ?? 0), !link.hasAttribute('data-still'))
  })
})
views.forEach((button, i) => button.addEventListener('click', () => {
  if (view === i) return
  const n = pending ?? frame()
  const r = roof(n)
  const at = cuts[view][r].reduce((best, t, j, a) => Math.abs(t - n) < Math.abs(a[best] - n) ? j : best, 0)
  choose(i, cuts[i][r][at], !film.paused)
}))
roofs.forEach((button, i) => button.addEventListener('click', () => jump(cuts[view][i][0])))
marks.forEach((button, i) => button.addEventListener('click', () => jump(cuts[view][roof(pending ?? frame())][i])))
one('.prev', player).addEventListener('click', () => jump((pending ?? frame()) - 1))
one('.next', player).addEventListener('click', () => jump((pending ?? frame()) + 1))
for (const name of ['loadeddata', 'canplay', 'seeked']) {
  film.addEventListener(name, () => {
    applyPosition()
    redraw()
  })
}
film.addEventListener('error', () => { one('.issue', player).hidden = false })
for (const name of ['timeupdate', 'play', 'pause', 'ended']) {
  film.addEventListener(name, () => redraw())
}
player.addEventListener('keydown', event => {
  if (event.metaKey || event.ctrlKey || event.altKey) return
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault()
    jump((pending ?? frame()) + (event.key === 'ArrowLeft' ? -1 : 1))
  } else if (event.code === 'Space' && !event.repeat && !event.target.closest('button:not(.dismiss),a')) {
    event.preventDefault()
    toggleFilm()
  }
})
one('.dismiss', player).addEventListener('click', () => player.close())
player.addEventListener('click', event => {
  if (event.target !== player) return
  const rect = player.getBoundingClientRect()
  if (event.clientX < rect.left || event.clientY < rect.top || event.clientX > rect.right || event.clientY > rect.bottom) player.close()
})
player.addEventListener('close', () => {
  if (player.open) return
  ++request
  pending = null
  film.pause()
  trigger?.focus({preventScroll:true})
  synchronizePreviews()
})
// Links from the repository can open one recording without downloading both.
const directClips = new Map([['#watch', 0], ['#slow', 1]])
function openRecording() {
  if (!directClips.has(location.hash) || !player.showModal) return
  trigger = one('.watch')
  if (!player.open) player.showModal()
  synchronizePreviews()
  choose(directClips.get(location.hash), 0, !reduced.matches)
}
player.addEventListener('close', () => {
  if (!player.open && directClips.has(location.hash)) {
    history.replaceState(history.state, '', location.pathname + location.search)
  }
})
window.addEventListener('hashchange', openRecording)
// Let the initial navigation finish before starting a direct-linked video.
// WebKit can otherwise wait for the first frame while the player waits for load.
window.addEventListener('load', () => {
  if (directClips.has(location.hash)) {
    setTimeout(() => { if (!player.open) openRecording() }, 0)
  }
}, {once: true})
document.documentElement.classList.add('js')

// Reveal each group once. Until observed, the page is fully visible without scripts.
if (!reduced.matches && 'IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      reveal.unobserve(entry.target)
      entry.target.classList.add('in-view')
    }
  }, {rootMargin: '0px 0px -3% 0px'})
  for (const group of [
    '.choice h2, .selectors, .example',
    '.heading h2, .heading p, .arrows',
    '.sequence li a',
    '.place h2, .lead',
    '.mosaic figure, .map, .key dl, .key p, .key a',
    'footer > .endlinks > div, .print'
  ]) {
    all(group).forEach((element, i) => {
      element.style.setProperty('--lag', (i % 4) * 75 + 'ms')
      reveal.observe(element)
    })
  }
}
