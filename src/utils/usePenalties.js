import { useState, useCallback, useMemo } from 'react'
import { pickEffect, computeMazeStyle, PERMANENT_EFFECTS } from './penalties'

export const usePenalties = () => {
  // How many times each permanent effect has been applied
  const [stacks, setStacks] = useState({})
  // Currently displayed announcement { label, msg, isPrank }
  const [announcement, setAnnouncement] = useState(null)
  // Darkness side-effect active
  const [darkness, setDarkness] = useState(false)
  // Shake trigger (increments to re-trigger animation)
  const [shakeKey, setShakeKey] = useState(0)
  // Total mistake counter
  const [mistakeCount, setMistakeCount] = useState(0)
  // Shuffle doors trigger (increments each time the effect fires)
  const [shuffleDoorsKey, setShuffleDoorsKey] = useState(0)

  const applyPenalty = useCallback(() => {
    const effect = pickEffect(stacks, mistakeCount)
    setMistakeCount(n => n + 1)
    setShakeKey(k => k + 1)

    // Show announcement
    setAnnouncement({
      label: effect.label,
      msg: effect.msg,
      isPrank: !!effect.duration
    })
    setTimeout(() => setAnnouncement(null), effect.duration ?? 2800)

    if (effect.sideEffect === 'darkness') {
      setDarkness(true)
      setTimeout(() => setDarkness(false), effect.darknessDuration ?? effect.duration)
    }

    if (effect.sideEffect === 'shuffleDoors') {
      setShuffleDoorsKey(k => k + 1)
    }

    // Permanent effects: increment stacks
    if (!effect.duration) {
      setStacks(prev => ({ ...prev, [effect.id]: (prev[effect.id] ?? 0) + 1 }))
    }
  }, [stacks, mistakeCount])

  const reset = useCallback(() => {
    setStacks({})
    setAnnouncement(null)
    setDarkness(false)
    setShakeKey(0)
    setMistakeCount(0)
    setShuffleDoorsKey(0)
  }, [])

  // Maze CSS style derived from active stacks 
  const mazeStyle = useMemo(() => computeMazeStyle(stacks), [stacks])

  // Active permanent effects for display (only those with at least 1 stack)
  const activeEffects = useMemo(
    () => PERMANENT_EFFECTS.filter(e => stacks[e.id]),
    [stacks]
  )

  return {
    applyPenalty,
    reset,
    mazeStyle,
    shakeKey,
    announcement,
    activeEffects,
    mistakeCount,
    darkness,
    shuffleDoorsKey,
    invertLR: !!stacks.invertLR,
    invertUD: !!stacks.invertUD
  }
}
