/**
 * Taklifnoma uchun sokin, romantik pianino kuyi yaratadi.
 *
 *   node tools/make-music.mjs
 *
 * Natija: tools/music.wav  (keyin ffmpeg bilan mp3 ga o'giriladi)
 *
 * Kuy F-major da, 60 BPM. 8 taktdan iborat halqa 4 marta takrorlanadi.
 * Oxiridagi reverb dumi boshiga qaytarib qo'shiladi — shuning uchun
 * musiqa uzluksiz (seamless) takrorlanadi, tikish joyi eshitilmaydi.
 */

import { writeFileSync } from 'node:fs'

const SR = 44100
const BPM = 60
const BEAT = 60 / BPM // 1 soniya
const BAR = BEAT * 4 // 4 soniya

// ---------- notalar ----------

const midi = (n) => 440 * Math.pow(2, (n - 69) / 12)

// F major akkordlari: [bas, kvinta, detsima] — chap qo'l arpeggiosi uchun
const CHORDS = [
  { name: 'Fmaj7', arp: [53, 60, 65, 60], pad: [53, 57, 60, 64] },
  { name: 'Dm7', arp: [50, 57, 62, 57], pad: [50, 53, 57, 60] },
  { name: 'Bbmaj7', arp: [46, 53, 58, 53], pad: [46, 50, 53, 57] },
  { name: 'Csus4', arp: [48, 55, 60, 55], pad: [48, 53, 55, 60] },
  { name: 'Fmaj7', arp: [53, 60, 65, 60], pad: [53, 57, 60, 64] },
  { name: 'Dm7', arp: [50, 57, 62, 57], pad: [50, 53, 57, 60] },
  { name: 'Gm7', arp: [43, 50, 55, 50], pad: [43, 46, 50, 53] },
  { name: 'C7', arp: [48, 55, 60, 55], pad: [48, 52, 55, 58] },
]

// O'ng qo'l kuyi: [takt, taktdagi ulush (beat), nota, davomiyligi (beat)]
const MELODY = [
  [0, 0, 69, 2], [0, 2, 72, 2],
  [1, 0, 69, 2.5], [1, 3, 67, 1],
  [2, 0, 65, 2], [2, 2, 69, 2],
  [3, 0, 67, 3.5],
  [4, 0, 69, 2], [4, 2, 72, 2],
  [5, 0, 74, 2.5], [5, 3, 72, 1],
  [6, 0, 70, 2], [6, 2, 69, 2],
  [7, 0, 67, 2], [7, 2, 65, 2],
]

const LOOPS = 4
const BARS = CHORDS.length * LOOPS
const LOOP_SECONDS = BARS * BAR
const TAIL = 6 // reverb dumi uchun qo'shimcha soniya

const N = Math.ceil(LOOP_SECONDS * SR)
const NT = N + Math.ceil(TAIL * SR)

const left = new Float64Array(NT)
const right = new Float64Array(NT)

// ---------- pianino tovushi (additive sintez) ----------

/**
 * Bitta pianino notasini bufferga qo'shadi.
 * Haqiqiy pianinodagidek: yuqori obertonlar biroz "kerilgan" (inharmonicity)
 * va tezroq so'nadi, past notalar uzoqroq jaranglaydi.
 */
function note(startSec, freq, velocity, holdSec, pan) {
  const start = Math.floor(startSec * SR)
  if (start >= left.length) return

  // past notalar uzoq, baland notalar qisqa so'nadi
  const decay = Math.max(1.4, 7.5 - Math.log2(freq / 55) * 1.15)
  const release = Math.min(decay, holdSec + 2.2)
  const dur = Math.min(release + 1.5, (left.length - start) / SR)
  const len = Math.floor(dur * SR)

  const B = 0.0004 // inharmonicity
  const partials = Math.min(16, Math.max(6, Math.floor(6000 / freq)))

  // obertonlar amplitudasi — sekin bosilganda yuqori obertonlar kamroq
  const amps = []
  const phases = []
  const freqs = []
  for (let n = 1; n <= partials; n++) {
    const f = freq * n * Math.sqrt(1 + B * n * n)
    if (f > SR / 2.2) break
    freqs.push(f)
    amps.push((1 / Math.pow(n, 1.35)) * Math.pow(velocity, 0.5 + n * 0.06))
    phases.push(Math.random() * Math.PI * 2)
  }

  const attack = 0.006 * SR
  // pan: -1 = chapda, 0 = o'rtada, +1 = o'ngda
  const gainL = Math.cos(((pan + 1) / 2) * Math.PI * 0.5)
  const gainR = Math.sin(((pan + 1) / 2) * Math.PI * 0.5)

  for (let i = 0; i < len; i++) {
    const t = i / SR
    // ikki bosqichli so'nish: tez boshlanish + uzun dum
    const decayEnv =
      0.65 * Math.exp(-t / (decay * 0.22)) + 0.35 * Math.exp(-t / decay)
    // to'xtatishni faqat so'nish bo'yicha tekshiramiz — attack rampasi
    // boshida 0 bo'lgani uchun uni hisobga olsak, birinchi sampldayoq uziladi
    if (decayEnv < 1e-5) break
    const env = decayEnv * (i < attack ? i / attack : 1)

    let s = 0
    for (let p = 0; p < freqs.length; p++) {
      // yuqori obertonlar tezroq so'nadi
      const pd = Math.exp((-t * (p + 1)) / (decay * 2.6))
      s += amps[p] * pd * Math.sin(2 * Math.PI * freqs[p] * t + phases[p])
    }

    const v = s * env * velocity * 0.16
    left[start + i] += v * gainL
    right[start + i] += v * gainR
  }
}

// ---------- notalarni joylashtirish ----------

for (let bar = 0; bar < BARS; bar++) {
  const chord = CHORDS[bar % CHORDS.length]
  const t0 = bar * BAR
  const cycle = Math.floor(bar / CHORDS.length)
  // har takrorda ozgina jonliroq / sokinroq — mexanik eshitilmasligi uchun
  const dyn = [0.9, 1.0, 0.86, 0.96][cycle % 4]

  // chap qo'l: sakkiztalik arpeggio
  for (let i = 0; i < 8; i++) {
    const n = chord.arp[i % 4]
    const t = t0 + i * (BEAT / 2)
    // birinchi zarb kuchliroq — vals hissi
    const vel = (i === 0 ? 0.5 : i % 2 === 0 ? 0.36 : 0.28) * dyn
    note(t + (Math.random() - 0.5) * 0.008, midi(n), vel, BEAT / 2, -0.35)
  }

  // ushlab turiladigan akkord (juda sokin, fon uchun)
  if (bar % 2 === 0) {
    for (const n of chord.pad) {
      note(t0 + Math.random() * 0.02, midi(n), 0.14 * dyn, BAR, -0.1)
    }
  }

  // o'ng qo'l: kuy
  for (const [b, beat, n, dur] of MELODY) {
    if (b !== bar % CHORDS.length) continue
    const t = t0 + beat * BEAT
    note(t + (Math.random() - 0.5) * 0.012, midi(n), 0.62 * dyn, dur * BEAT, 0.3)
    // yumshoq oktava — kuyni "yorituvchi" qo'shimcha ovoz
    note(t + 0.02, midi(n + 12), 0.12 * dyn, dur * BEAT, 0.45)
  }
}

// ---------- reverb (Schroeder: 4 comb + 2 allpass) ----------

function comb(input, delay, feedback, damp) {
  const out = new Float64Array(input.length)
  const buf = new Float64Array(delay)
  let idx = 0
  let store = 0
  for (let i = 0; i < input.length; i++) {
    const y = buf[idx]
    out[i] = y
    store = y * (1 - damp) + store * damp // yuqori chastotalarni yumshatish
    buf[idx] = input[i] + store * feedback
    idx = (idx + 1) % delay
  }
  return out
}

function allpass(input, delay, g) {
  const out = new Float64Array(input.length)
  const buf = new Float64Array(delay)
  let idx = 0
  for (let i = 0; i < input.length; i++) {
    const bufOut = buf[idx]
    out[i] = -input[i] + bufOut
    buf[idx] = input[i] + bufOut * g
    idx = (idx + 1) % delay
  }
  return out
}

function reverb(input, offset) {
  const combs = [1557, 1617, 1491, 1422, 1277, 1356].map((d) => d + offset)
  let sum = new Float64Array(input.length)
  for (const d of combs) {
    const c = comb(input, d, 0.83, 0.32)
    for (let i = 0; i < sum.length; i++) sum[i] += c[i] / combs.length
  }
  sum = allpass(sum, 225 + offset, 0.5)
  sum = allpass(sum, 556 + offset, 0.5)
  sum = allpass(sum, 441 + offset, 0.5)
  return sum
}

console.log('reverb hisoblanmoqda...')
const wetL = reverb(left, 0)
const wetR = reverb(right, 23) // ozgina farq — kengroq stereo

const WET = 0.3
for (let i = 0; i < NT; i++) {
  left[i] = left[i] * (1 - WET * 0.4) + wetL[i] * WET
  right[i] = right[i] * (1 - WET * 0.4) + wetR[i] * WET
}

// ---------- dumni boshiga qaytarish (uzluksiz halqa) ----------

for (let i = N; i < NT; i++) {
  left[i - N] += left[i]
  right[i - N] += right[i]
}

// ---------- normalizatsiya va yozish ----------

let peak = 0
for (let i = 0; i < N; i++) {
  peak = Math.max(peak, Math.abs(left[i]), Math.abs(right[i]))
}
// fonda jaranglaydi — shuning uchun tinch daraja
const gain = (0.72 / peak) * 1.0
console.log('peak', peak.toFixed(3), '-> gain', gain.toFixed(3))

const buf = Buffer.alloc(44 + N * 4)
buf.write('RIFF', 0)
buf.writeUInt32LE(36 + N * 4, 4)
buf.write('WAVE', 8)
buf.write('fmt ', 12)
buf.writeUInt32LE(16, 16)
buf.writeUInt16LE(1, 20) // PCM
buf.writeUInt16LE(2, 22) // stereo
buf.writeUInt32LE(SR, 24)
buf.writeUInt32LE(SR * 4, 28)
buf.writeUInt16LE(4, 32)
buf.writeUInt16LE(16, 34)
buf.write('data', 36)
buf.writeUInt32LE(N * 4, 40)

const clip = (v) => Math.max(-32768, Math.min(32767, Math.round(v * 32767)))
for (let i = 0; i < N; i++) {
  buf.writeInt16LE(clip(left[i] * gain), 44 + i * 4)
  buf.writeInt16LE(clip(right[i] * gain), 44 + i * 4 + 2)
}

const out = new URL('./music.wav', import.meta.url)
writeFileSync(out, buf)
console.log(`yozildi: ${out.pathname} — ${(LOOP_SECONDS).toFixed(1)}s, ${(buf.length / 1048576).toFixed(1)} MB`)
