// ============= CONFIG =============
// Fecha de inicio: 16 Nov 2025 a las 19:00 (7pm)
const START_DATE = new Date(2025, 10, 16, 19, 0, 0); // mes 10 = noviembre

// Mensaje final (después del árbol)
const MESSAGE_TEXT = "Si pudiera elegir un lugar seguro, sería a tu lado. Cada día contigo se siente como un regalo que no sabía que necesitaba. Amorcito, gracias por llegar a mi vida y hacerla más bonita sin siquiera intentarlo. Este detalle es solo una forma de mostrarte cuánto te pienso. ❤️";

const PHRASES = [
  // 30 originales
  "A tu lado todo se siente más bonito.",
  "Eres mi lugar favorito, sin duda alguna.",
  "No sabía que necesitaba a alguien como tú.",
  "Tus abrazos son mi lugar seguro.",
  "Si tú estás, todo vale la pena.",
  "Me encantas más cada día.",
  "Tu sonrisa es de mis cosas favoritas.",
  "Me haces feliz sin darte cuenta.",
  "A veces te pienso más de lo que debería.",
  "Te quiero cerquita, siempre.",
  "Eres mi casualidad más bonita.",
  "Me encanta cómo haces que todo sea mejor.",
  "No hay día que no piense en ti.",
  "Ojalá supieras lo mucho que significas.",
  "Gracias por existir justo donde yo existo.",
  "Cuando pienso en amor, pienso en ti.",
  "Tu voz siempre será uno de mis sonidos favoritos.",
  "Me haces sentir cosas que no sabía describir.",
  "Quiero que te quedes mucho tiempo en mi vida.",
  "No sé qué hiciste, pero me encantas demasiado.",
  "Tu presencia tiene algo que me calma.",
  "Hay personas bonitas, pero ninguna como tú.",
  "Te pienso y sonrío sin querer.",
  "Con poquito haces mucho en mí.",
  "Me haces querer ser mi mejor versión.",
  "Eres un antes y después en mi vida.",
  "No quiero perderte nunca.",
  "Me gustas, así de simple, así de fuerte.",
  "Gracias por volver mis días más ligeros.",
  "No sé cómo, pero contigo todo es mejor.",

  // ★ 20 nuevas
  "Eres mi historia favorita que quiero seguir escribiendo.",
  "Mi corazón late más bonito cuando estás tú.",
  "Lo mejor que me pasó fue coincidir contigo.",
  "Eres mi paz en días pesados.",
  "A tu lado todo tiene sentido.",
  "Mi mundo es más bonito desde que llegaste tú.",
  "Quisiera pausarte en mis momentos favoritos.",
  "Tu forma de querer me hizo creer de nuevo.",
  "Te pienso y el día se arregla.",
  "Qué suerte la mía de tenerte cerca.",
  "Eres la única persona que siempre quiero ver.",
  "Me encantas incluso cuando no lo intentas.",
  "Nunca había querido tanto a alguien.",
  "Eres lo primero bonito que pienso en el día.",
  "A veces me sorprende lo mucho que te quiero.",
  "Ojalá pudiera abrazarte siempre.",
  "Te miro y me siento en casa.",
  "Me haces sentir que todo va a estar bien.",
  "Cada día me enamoro un poquito más de ti.",
  "Eres mi sueño más despierto."
];

// Cada registro contiene el título, los créditos, el ID de pista y la lista (0 o 1).
const tracks = [
  ["Young And Beautiful","Lana Del Rey","2nMeu6UenVvwUktBCpLMK9",1],
  ["Video Games","Lana Del Rey","7mc6gNNKbrCrYGDoVKaVna",1],
  ["Love","Lana Del Rey","2Kerz9H9IejzeIpjhDJoYG",0],
  ["Love song","Lana Del Rey","5tyMJlMqaggzvuX7TtlrTe",0],
  ["Die For You","The Weeknd","2Ch7LmS7r2Gy2kc64wv3Bz",0],
  ["I Feel It Coming","The Weeknd, Daft Punk","3dhjNA0jGA8vHBQ1VdD6vV",0],
  ["Earned It (Fifty Shades Of Grey)","The Weeknd","4frLb7nWtsz2ymBE6k2GRP",0],
  ["Out of Time","The Weeknd","2SLwbpExuoBDZBpjfefCtV",1],
  ["Ojitos Lindos","Bad Bunny, Bomba Estéreo","3k3NWokhRRkEPhCzPmV8TW",0],
  ["Moscow Mule","Bad Bunny","6Xom58OOXk2SoU711L2IXO",0],
  ["Otro Atardecer","Bad Bunny, The Marías","0E0DRHf5PfMeor0ZCwB3oT",1],
  ["Enséñame a Bailar","Bad Bunny","2NMjggapJcXXM7WccGEBUO",0],
  ["BIRDS OF A FEATHER","Billie Eilish","6dOtVTDdiauQNBQEDOtlAB",0],
  ["ocean eyes","Billie Eilish","2uIX8YMNjGMD7441kqyyNU",1],
  ["Billie Bossa Nova","Billie Eilish","2KnuaZYoGzDoHiBTNYOTXG",0],
  ["Halley's Comet","Billie Eilish","5XsAal7ZcWg1I5T4NcRjkv",1],
  ["Sweater Weather","The Neighbourhood","00xYOITpx6SEi1ntfdlA39",0],
  ["Softcore","The Neighbourhood","2K7xn816oNHJZ0aVqdQsha",1],
  ["You Get Me So High","The Neighbourhood","7zwn1eykZtZ5LODrf7c0tS",1],
  ["Stuck with Me","The Neighbourhood","6eMeqiSoQYtM8u3vvfth21",1]
]
const lists = [0,1].map(tone => tracks.filter(track => track[3] === tone))
const byId = id => document.getElementById(id)
const body = document.body
const motion = matchMedia('(prefers-reduced-motion: reduce)')
const control = byId('motion')
let phraseTimer
function pause(value) {
  body.classList.toggle('still', value)
  const label = value ? 'Activar animaciones' : 'Pausar animaciones'
  control.title = label
  control.setAttribute('aria-label',label)
  control.querySelector('path').setAttribute('d', value ? 'M7 5L18 12L7 19Z' : 'M9 6v12m6-12v12')
  schedulePhrase()
}
pause(motion.matches)
motion.addEventListener('change', () => pause(motion.matches))
control.onclick = () => pause(!body.classList.contains('still'))
byId('message').textContent = MESSAGE_TEXT

function clock() {
  const seconds = Math.max(0, Math.floor((Date.now() - START_DATE) / 1000))
  const time = [3600,60,1].map(n => String(Math.floor(seconds/n) % (n===3600?24:60)).padStart(2,'0'))
  const days = Math.floor(seconds / 86400)
  byId('timer').textContent = days + (days===1?' día · ':' días · ') + time.join(':')
}
clock()
setInterval(() => { if (!byId('carta').hidden) clock() },1000)

let phrases = []
function canRotate(){
  return body.dataset.page === 'carta' && !document.hidden &&
    !motion.matches && !body.classList.contains('still')
}
function schedulePhrase(){
  clearTimeout(phraseTimer)
  if (canRotate()) phraseTimer = setTimeout(() => {
    if (canRotate()) nextPhrase()
  },6000)
}
function nextPhrase(manual=false){
  const words = byId('words')
  if (!phrases.length) phrases = PHRASES.slice()
  let index = Math.floor(Math.random()*phrases.length)
  if (phrases[index] === words.textContent) index = (index+1) % phrases.length
  words.textContent = phrases.splice(index,1)[0]
  byId('spokenPhrase').textContent = manual ? words.textContent : ''
  schedulePhrase()
}
nextPhrase()
byId('phrase').onclick = () => nextPhrase(true)
document.addEventListener('visibilitychange',schedulePhrase)
window.addEventListener('pagehide',() => clearTimeout(phraseTimer))
window.addEventListener('pageshow',schedulePhrase)

function show(page,focus) {
  byId(body.dataset.page).hidden = true
  body.dataset.page = page
  byId(page).hidden = false
  schedulePhrase()
  byId('back').hidden = page === 'inicio'
  byId('where').textContent = page === 'carta' ? 'Inicio' : 'Carta'
  body.classList.toggle('flower',page !== 'inicio')
  window.scrollTo(0,0)
  byId(focus).focus({preventScroll:true})
}
byId('open').onclick = () => {
  clock()
  show('carta','saludo')
}
byId('music').onclick = () => show('ruleta','title')
function goBack(){
  closePlayer()
  if(body.dataset.page === 'ruleta'){
    show('carta','music')
    byId('music').scrollIntoView({block:'nearest'})
  } else if(body.dataset.page === 'carta') show('inicio','open')
}
byId('back').onclick = goBack
document.addEventListener('keydown', event => { if(event.key === 'Escape') goBack() })

// Solo se guardan identificadores públicos. Si el navegador impide escribir,
// la sesión continúa con una copia en memoria.
const historyByList = [[],[]]
let storage = true
function read(tone){
  if(storage){
    try {
      const value = JSON.parse(localStorage.getItem('arbol.v1.'+tone) || '[]')
      if(Array.isArray(value)){
        historyByList[tone] = [...new Set(value.filter(id => lists[tone].some(t => t[2] === id)))]
      }
    } catch { storage = false }
  }
  return historyByList[tone]
}
function draw(tone) {
  const list = lists[tone]
  const seen = read(tone)
  const last = seen.at(-1)
  if(seen.length === list.length) seen.length = 0
  const pool = list.filter(t => !seen.includes(t[2]) && t[2] !== last)
  const track = pool[Math.floor(Math.random()*pool.length)]
  seen.push(track[2])
  if(storage){
    try { localStorage.setItem('arbol.v1.'+tone,JSON.stringify(seen)) }
    catch { storage = false }
  }
  return track
}

let tone = 0, rotation = 0, current = null
const spin = byId('spin')
const load = byId('load')
const embed = byId('embed')
function closePlayer() {
  embed.replaceChildren()
  load.setAttribute('aria-expanded','false')
  load.textContent = 'Cargar reproductor de Spotify'
}
function render(track) {
  closePlayer()
  current = track
  const total = lists[tone].length
  byId('result').hidden = !track
  const index = lists[tone].indexOf(track)
  const step = 360 / total
  const target = index < 0 ? 0 : (360 - step * index) % 360
  rotation += (target - rotation % 360 + 360) % 360
  byId('vinyl').style.transform = 'rotate('+rotation+'deg)'
  const seen = historyByList[tone]
  const marks = lists[tone].map((entry,i) => {
    const mark = document.createElement('b')
    mark.textContent = String(i+1).padStart(2,'0')
    mark.style.setProperty('--angle',i*step+'deg')
    mark.className = i===index ? 'picked' : seen.includes(entry[2]) ? 'used' : ''
    return mark
  })
  byId('marks').replaceChildren(...marks)
  byId('count').textContent = track
    ? 'Pista '+marks[index].textContent+' · '+seen.length+' de '+total
    : total+' canciones'
  byId('song').textContent = track ? track[0] : '¿Qué canción saldrá?'
  byId('artist').textContent = track ? track[1] : ''
  spin.textContent = track ? 'Volver a girar' : 'Girar la ruleta'
  if(track) byId('link').href = 'https://open.spotify.com/track/'+track[2]
}
function restore(){
  const id = read(tone).at(-1)
  render(lists[tone].find(t => t[2] === id))
}
document.querySelectorAll('input[name=tone]').forEach(input => {
  input.checked = input.value === '0'
  input.onchange = () => {
    tone = Number(input.value)
    restore()
  }
})
restore()
spin.onclick = () => {
  const chosen = draw(tone)
  rotation += 720
  render(chosen)
  spin.scrollIntoView({block:'nearest'})
}
load.onclick = () => {
  if(embed.childElementCount) return closePlayer()
  const frame = document.createElement('iframe')
  frame.title = 'Spotify · '+current[0]+' · '+current[1]
  frame.referrerPolicy = 'no-referrer'
  frame.allow = "encrypted-media; fullscreen; picture-in-picture; autoplay 'none'"
  frame.src = 'https://open.spotify.com/embed/track/'+current[2]
  embed.append(frame)
  load.setAttribute('aria-expanded','true')
  load.textContent = 'Cerrar reproductor'
  byId('result').scrollIntoView({block:'nearest'})
}
