// Run with Node 20+. No package installation, network calls, or API credentials.
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { saaya, pixels } from './saaya.mjs'

const load = (path, encoding = 'utf8') => readFileSync(new URL(path, import.meta.url), encoding)
const font = load('../artwork/jersey10.woff2', 'base64')
const scene = load('../artwork/vizag.webp', 'base64')
const base = load('card.css')
const motion = load('motion.css')
const fontLicense = load('../artwork/OFL.txt')
const output = fileURLToPath(new URL('../assets/', import.meta.url))
mkdirSync(output, {recursive:true})

const group = (x, y, scale, content) =>
  `<g transform="translate(${x} ${y}) scale(${scale})">${content}</g>`
const color = {v:'var(--violet)', w:'var(--base)'}
const gamepad = pixels(0,0,`
  ..vvvvv...vvvvv
  .vvvvvvvvvvvvvvv
  .vvvwvvvvvvvwvvv
  vvvwwwvvvvwvvvvvv
  vvvvwvvvvvvvvvvvv
  vvvvvvvvvvvvvvvvv
  vvvv.........vvvv
  vvv...........vvv
`,color)
const pin = pixels(0,0,`
  ...vvv
  .vvvvvvv
  .vvvvvvv
  vvvwwwvvv
  vvvwwwvvv
  vvvwwwvvv
  .vvvvvvv
  .vvvvvvv
  ..vvvvv
  ...vvv
  ....v
`,color)
const house = pixels(0,0,`
  .....v
  ....vvv..v
  ...vvvvv.v
  ..vvvvvvvv
  .vvvvvvvvv
  vvvvvvvvvvv
  .vvvvvvvvv
  .vvvvvvvvv
  .vvvwwwvvv
  .vvvwwwvvv
  .vvvwwwvvv
`,color) + '<path class="door" fill="var(--trail)" d="M4 7h3v4H4z"/>'
const star = 'M6 0h1v1h1v2h1v1h4v1h-1v1h-1v1h-1v2h1v3h-1v-1H8v-1H7V9H6v1H5v1H3v1H2V9h1V7H2V6H1V5H0V4h4V3h1V1h1Z'

function motivationStars(mobile) {
  // Position every star on the same centerline and use a whole-pixel stride.
  const stride = mobile ? 38 : 26
  const scale = mobile ? 2.25 : 1.5
  const center = mobile ? -7.5 : -6
  return Array.from({length:5}, (_,i) => group(i*stride,center - 6*scale,scale,
    `<path class="star${i===4?' last':''}" fill="var(--gold)" d="${star}"/>
     <path fill="white" opacity=".65" d="M5 3h1v2H5zM3 5h2v1H3z"/>`)).join('')
}

// The trail advances to the house when the reply arrives.
function trail(width, scale) {
  const count = 13
  const space = width / scale
  const ticks = Array.from({length:count}, (_,i) =>
    `<rect class="step" x="${(15 + i*(space-32)/(count-1)).toFixed(1)}" y="4" width="3" height="3" style="--action:s${i}"/>`).join('')
  return group(0,0,scale, pin + '<g>'+ticks+'</g>' + group(space-11,0,1,house))
}
const trailCSS = Array.from({length:13}, (_,i) => {
  const at = 5+i*5.5
  return `@keyframes s${i}{0%,${at}%,98%,100%{fill:var(--trail)}${at+1}%,95%{fill:var(--track)}}`
}).join('\n')

function identity(mobile) {
  const stats = [
    ['BUILDING','<text class="value">Saaya</text>'],
    ['MOOD','<text class="value hello">Cheerful</text><text class="value watch">On watch</text><text class="value safe">Relieved</text>'],
    ['MOTIVATION',motivationStars(mobile)]
  ]
  const pad = mobile ? 30 : 0
  const width = mobile ? 460 : 266
  const rows = stats.map(([label,content],i)=>
    group(0,(mobile?155:129)+i*(mobile?40:31),1,
      `<text class="label" y="-1">${label}</text>` + group(mobile?191:116,0,1,content))).join('')
  return group(pad,0,1,`
    ${group(mobile?308:0,mobile?33:2,mobile?2:1.5,gamepad)}
    <text x="${mobile?352:36}" y="${mobile?48:13}" class="label">PLAYER 01</text>
    <text y="${mobile?58:56}" class="pixel">Abhishai Vardhan</text>
    <text y="${mobile?91:81}" class="role">Founder at Nexaflow Studios</text>
    <path stroke="var(--line)" stroke-width="2" stroke-dasharray="4 5" d="M0 ${mobile?114:100}h${width}"/>
    ${rows}
    ${group(0,mobile?264:218,1,trail(width,mobile?3:2))}
  `)
}

const stars = [[22,19,1],[94,25,1],[166,24,1.4],[18,83,1.4],[182,131,1],[456,15,1],
 [422,134,1.25],[302,24,1.25],[245,12,.75],[468,81,.8],[80,73,.8],[381,17,.7],[144,36,.82],[37,105,.7]]
const sky = stars.map(([x,y,s],i)=>group(x,y,s,
  `<path class="spark" style="--delay:-${(i*.79).toFixed(2)}s" fill="${i%3?'#fff5ce':'#facbff'}" d="M-1 -5h2v4h4v2H1v4h-2V1h-4v-2h4z"/>`)).join('')

const bubble = `<path fill="#24113e" opacity=".48" transform="translate(0 5)" d="M14 0H241V5H248V12H253V80H248V87H241V92H14V87H-13V82H-7V76H0V12H5V5H14Z"/>
  <path stroke="#25163f" stroke-width="4" fill="#fffdf6" d="M14 0H241V5H248V12H253V80H248V87H241V92H14V87H-13V82H-7V76H0V12H5V5H14Z"/>`

const dialogue = `
  <g class="intro">
    <g transform="translate(215 33)">
      ${bubble}
      <text class="speech greet" x="18" y="39">hi, i’m <tspan class="emphasis">abhishai!</tspan></text>
      <text class="speech detail" x="18" y="71">i’m building <tspan class="emphasis">saaya.</tspan></text>
    </g>
  </g>
  <g class="check">
    <g transform="translate(215 33)">
      ${bubble}
      <text class="speech" x="20" y="39">text me when</text>
      <text class="speech" x="20" y="71">you get <tspan class="emphasis">home.</tspan></text>
    </g>
  </g>
  <g class="reply">
    <g transform="translate(275 138)">
      <path stroke="#281641" stroke-width="4" fill="#662fa2" d="M10 0H166V5H172V10H177V37H183V43H190V48H166V53H10V48H5V43H0V10H5V5H10Z"/>
      <text x="15" y="36" class="incoming">home safe!</text>
      ${group(140,14,2,`<path fill="#ffda65" d="${star}"/>`)}
    </g>
  </g>`

const frame = 'M10 0H480V5H485V10H490V244H485V249H480V254H10V249H5V244H0V10H5V5H10Z'
const screen = `
  <defs><clipPath id="frame"><path d="${frame}"/></clipPath></defs>
  <g clip-path="url(#frame)">
    <path fill="#5225a3" d="M0 0h490v254H0z"/>
    <image width="490" height="254" preserveAspectRatio="xMidYMid slice" xlink:href="data:image/webp;base64,${scene}"/>
    ${sky}
    <g transform="translate(311 5)"><g class="streak">
      <path fill="#fff4ba" d="M0 8h4v4H0zM4 6h5v2H4zM9 4h5v2H9zM14 2h5v2H14z"/>
    </g></g>
    ${group(21,45,3.5,saaya)}
    <path class="wave-mark" fill="#fff4b7" d="M175 88h5v-5h5v5h-5v5h-5zM184 100h10v4h-10z"/>
    <g class="confetti">
      ${group(165,61,1.55,`<path fill="#ffda65" d="${star}"/>`)}
      ${group(40,79,1.2,`<path fill="#fff2a3" d="${star}"/>`)}
      ${group(79,40,1,`<path fill="#ffd053" d="${star}"/>`)}
    </g>
${dialogue}
  </g>
  <path fill="none" stroke="#271642" stroke-width="4" d="${frame}"/>`

function card(mobile, still) {
  const [w,h] = mobile ? [520,598] : [830,300]
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
 width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="title story">
<title id="title">Abhishai Vardhan, founder at Nexaflow Studios</title>
<desc id="story">I’m building Saaya. On a rooftop by the sea, Saaya waves and waits for a “home safe” message. The path lights up, the fifth motivation star turns gold, and Saaya jumps for joy.</desc>
<!-- ${fontLicense.replaceAll('--','—')} -->
<style>
@font-face { font-family:Jersey; src:url(data:font/woff2;base64,${font}) format('woff2'); }
${base}
${still?'':motion+trailCSS}
${mobile ? '.pixel{font-size:47px}.role{font-size:22px}.label{font-size:18px}.value{font-size:23px}' : ''}
</style>
<rect x=".75" y=".75" rx="18" width="${w-1.5}" height="${h-1.5}" fill="var(--base)" stroke="var(--line)" stroke-width="1.5"/>
${group(mobile?15:22,mobile?15:23,1,screen)}
${group(mobile?0:539,mobile?276:28,1,identity(mobile))}
</svg>\n`
}
for (const mobile of [false,true]) {
  const name = mobile ? 'saaya-mobile' : 'saaya'
  writeFileSync(output + name + '.svg', card(mobile, false))
  writeFileSync(output + name + '-still.svg', card(mobile, true))
}
