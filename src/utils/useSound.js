import { useRef, useCallback } from 'react'

let _ctx = null
const ac = () => {
  if (!_ctx) _ctx = new (window.AudioContext || window.webkitAudioContext)()
  if (_ctx.state === 'suspended') _ctx.resume()
  return _ctx
}

// Single generic tone: freq → endFreq sweep, optional delay offset
const tone = (c, freq, endFreq, type, vol, dur, delay = 0) => {
  const o = c.createOscillator(),
    g = c.createGain()
  o.connect(g)
  g.connect(c.destination)
  o.type = type
  o.frequency.setValueAtTime(freq, c.currentTime + delay)
  if (endFreq)
    o.frequency.exponentialRampToValueAtTime(
      endFreq,
      c.currentTime + delay + dur
    )
  g.gain.setValueAtTime(vol, c.currentTime + delay)
  g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + delay + dur)
  o.start(c.currentTime + delay)
  o.stop(c.currentTime + delay + dur)
}

const SOUNDS = {
  step: c => tone(c, 160, null, 'sine', 0.07, 0.07),
  wall: c => tone(c, 120, 55, 'sine', 0.18, 0.09),
  door: c => {
    tone(c, 440, null, 'triangle', 0.1, 0.35)
    tone(c, 554, null, 'triangle', 0.1, 0.3, 0.07)
  },
  wrongDoor: c => tone(c, 260, 70, 'sawtooth', 0.22, 0.5),
  correctDoor: c =>
    [523, 659, 784, 1047].forEach((f, i) =>
      tone(c, f, null, 'triangle', 0.18, 0.45, i * 0.1)
    ),
  penalty: c => {
    tone(c, 380, 55, 'square', 0.16, 0.6, 0.08)
    tone(c, 200, 80, 'sawtooth', 0.12, 0.18)
  }
}

export const useSound = () => {
  const mutedRef = useRef(false)
  const play = useCallback(type => {
    if (mutedRef.current) return
    try {
      SOUNDS[type]?.(ac())
    } catch (_) {}
  }, [])
  const setMuted = useCallback(v => {
    mutedRef.current = v
  }, [])
  return { play, setMuted }
}
