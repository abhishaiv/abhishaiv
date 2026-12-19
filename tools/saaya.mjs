// Each letter is a single sprite pixel. Layers can move independently.
const colors = {
  k: '#271939', d: '#4a315f', v: '#755093', s: '#a784b2',
  a: '#ccaac4', b: '#ecd2cf', c: '#ffe8d3', w: '#fff5e3', h: '#fffdf6',
  p: '#ff9f9d', r: '#ffcbad',
  B: '#462374', C: '#6933ad', D: '#9051df', E: '#b67aff', F: '#d6acff', G: '#ffe2ff'
}

export function pixels(x, y, grid, palette = colors) {
  const paths = new Map()
  grid.trim().split('\n').forEach((line, row) => {
    for (const {0: run, index} of line.trim().matchAll(/([^.])\1*/g)) {
      const fill = palette[run[0]]
      if (!fill) throw new Error('Unknown pixel ' + run[0])
      const segment = `M${x+index} ${y+row}h${run.length}v1h-${run.length}z`
      paths.set(fill, (paths.get(fill) || '') + segment)
    }
  })
  return Array.from(paths, ([fill, d]) => `<path fill="${fill}" d="${d}"/>`).join('')
}

const feet = pixels(14, 45, `
  .kaabbbccckkbbbbccccaak
  .kaabbbccckkbbbbccccaak
  .ksaabbccckkaabbcccbak
  .ksaabbbcckksabbcccbak
  .ksaabbbcckkssabbbbak
  .ksaabbbcck.kvsaaaask
  ..ksaabbbak..kvsssvk
  ..kvsaaask....kkkkk
  ...kkkkkk
`)

const belly = pixels(7, 21, `
  .....kkkkkkkkkkkkkkkkkkkkkkkk
  ....kaaaaaaaaasaaaaaaaaaaaabak
  ....kaaaaaaaaaaabbbbbbbbbbbbakk
  ...kaaaabbbbbbbbbbbbbbbbbbbbbak
  ...kaaaaabbbbbbbbbbbbbbbbbbbbak
  ..kaaaaaaabbbbbbbbbbbbbbbbbbbbak
  ..kaaaaaaaaabbbbbbbbbbbbbbbbbbbk
  ..kaaaaaaaaabbbbbbbbbbbbbbbcccbk
  .ksaaaabbbbbbaaaaabbbbbbcccccccbk
  .ksaabbbbbbbbbbbbbbcccccccwwwwcbk
  .ksaabbbbbbbbbcccccccwwwwwwwwwcbk
  .ksabbbbbbbbccccccwwwwwwwwwwwwcbk
  .ksabbbbbbbcccccwwwwwwwwwwwwwwcbk
  .ksabbbbbbbccccwwwwwwwwwwwwwwwcbk
  .ksabbbbbbcccccwwwwwwwwwwwwwwccbk
  .ksabbbbbbccccwwwwwwwwwwwwwwwccbk
  .ksabbbbbbccccwwwwwwwwwwwwwwccbak
  .ksabbbbbbccccwwwwwwwwwwwwwwccbak
  .ksaabbbbbcccccwwwwwwwwwwwwcccak
  ..kaabbbbbbcccccwwwwwwwwwwccccak
  ..ksaabbbbbbccccccccwwwwwwcccbak
  ..ksaabbbbbbbccccccccccccccbbak
  ...ksaabbbbbbbcccccccccccccbbak
  ...kssaabbbbbbbbbccccccccbbbak
  ....kssaabbbbbbbbbbbbbbbbbbak
  .....kvssaaaaabbbbbbbbbbbask
  ......kkvssaaaaaaaaaaaasskk
  ........kkksssssssssskkk
  ...........kkkkkkkkkk
`)

const nearArm = pixels(10, 24, `
  ....aabbbcc
  ...aabbccccb
  ..aabbcccccb
  ..aabccccccb
  ..abbcccwwcb
  .sabcccwwwcb
  .sabcccwwwwca
  .sabcccwwwwcba
  .sabccccwwwwcba
  .saabccccwwwwcba
  ..sabccccwwwwwcba
  ..saabccccwwwwcba
  ...sabbbcccwwccba
  ....saabbbccccba
  .....ssaabbbbbas
  .......sssaaaass
  ..........ssss
`)

const farArm = pixels(36, 22, `
  .kkk
  .kcbk
  .kwcbk
  .kwwck
  .kwwcbk
  .kwwcbk
  .kwwccbk
  .kwwccbk
  .kwwccbk
  .kwwccbk
  .kwwcbak
  .kwwcbak
  .kccbak
  .kbbak
  ..kkk
`)

const raisedArm = pixels(36, 15, `
  .......kkk
  ......kwhhk
  .....kwwwhhk
  .....kwwwwhk
  ....kwwwwwhk
  ....kwwwwwhk
  ...kwwwwwcbk
  ..kcwwwwwcbk
  .kccwwwwcbak
  kcccwwwccbak
  kcccwwccbak
  kbcccccbak
  kbbbbbbak
  ksaaaask
  .ksssk
  ..kkk
`)

const head = pixels(10, 0, `
  ..........kkkkkkkkk
  .......kkkccwwwwwhhkkk
  .....kkbbcwwwwwwwwhhhhkk
  ....kabccwwwwwwwwwwwwhhhk
  ...kabbcwwwwwwwwwwwwwwwhhk
  ...kbbcwwwwwwwwwwwwwwwwwhk
  ..kabbcwwwwwwwwwwwwwwwwwhhk
  ..kbbcwwwwwwwwwwwwwwwwwwwhk
  .kabbcwwwwwwwwwwwwwwwwwwwhhk
  .kabcwwwwwwwwwwwwwwwwwwwwwhk
  .kabcwwwwwwwwwwwwwwwwwwwwwhk
  ksabcwwwwwwwwwwwwwwwwwwwwwwhk
  ksabcwwwwwwwwwwwwwwwwwwwwwwhk
  ksabcwwwwwwwwwwwwwwwwwwwwwwhk
  ksabcwwwwwwwwwwwwwwwwwwwwwwhk
  ksabbcwwwwwwwwwwwwwwwwwwwwwhk
  ksabbccwwwwwwwwwwwwwwwwwwwwhk
  ksabbbcccwwwwwwwwwwwwwwwwwwhk
  ksaabbbcccccccwwwwwwwwwwwwcck
  .ksaaabbbcccccccccwwwwwwcccbk
  ..kssaaabbbcccccccccccccccbak
  ...kksssaaaabbbbbbbbbbbbbbak
  .....kkkssssaaaaaaaaaaaaask
  ........kkkkkkkkkkkkkkkkkk
`)

const eyes = pixels(22, 10, `
  ...........kk
  .kk.......khdk
  khdk......kddk
  kddk.......kk
  .kk
`)
const smile = pixels(22, 11, `
  ...........kk
  .kk.......k..k
  k..k
`)
const blush = pixels(19, 15, 'prp.............rp')
const scarf = pixels(7, 16, `
  ...k...........................k
  ..kEk..........................kEk
  .kDFEkk........................kFDk
  .kCDEFFkk.....................kGFEk
  .kCDDEFFFkkkk...............kkGFEEDk
  kBCDDDEEEFFFFkkkkkkkkkkkkkkkFGFEEDCk
  kBCDDDDDEEEEEFFFFFFFFFFFFFFFFEEEEDCk
  kBCDDDDDDDDEEEEEEEEEEEEEEEEEEEEDDCk
  kBCCDDDDDDDDDDDDDDEEEEEEEEEEEEDDDCk
  .kBCCCDDDDDDDDDDDDDDDDDDDDDDDDCCBk
  ..kBBCCCCCCCCCCCCCDDDDDDDDDCCCCBk
  ...kkBBBCCCCCCCCCCCCCCCCCCCCBBkk
  .....kkkBBBBBBCCCCCCCCBBBBBkkk
  ........kkkkkkBBBBBBBBkkkkk
  ..............kkkkkkkk
`)
const tail = pixels(-2, 22, `
  ...........kkk
  ..........kEDCk
  .........kEDDCk
  .......kkEDDCBk
  .....kkEEDDCBk
  ..kkkEEDDDCCBk
  .kEFEDDDCCCBk
  kEFEEDCCCCBk
  .kDDDDCCBBk
  ..kCCCBBkk
  ...kBBkk
  ....kk
`)

export const saaya = `
  <g shape-rendering="crispEdges">
    <path class="shadow" fill="#201437" opacity=".7" d="M11 51h23v1h5v2h-6v1H12v-1H7v-2h4z"/>
    <g class="jump">
      ${feet}
      <g class="breath">
        <g class="tail">${tail}</g>
        <g class="down">${farArm}</g>
        <g class="up"><g class="wave">${raisedArm}</g></g>
        ${belly}
        <g class="nod">
          ${head}
          <g class="look"><g class="eyes">${eyes}</g><g class="grin">${smile}${blush}</g></g>
        </g>
        ${nearArm}
        ${scarf}
      </g>
    </g>
  </g>`
