import { useState, useEffect, useCallback, useRef } from 'react'
import { generateMaze, DIRS } from '../../utils/mazeGenerator'
import { usePenalties } from '../../utils/usePenalties'
import { useSound } from '../../utils/useSound'
import { PenaltyBanner } from './PenaltyBanner'
import { StartScreen } from './StartScreen'
import './Game.css'

const COLS = 15
const ROWS = 15
const CELL_SIZE = 40

const wallStyle = has =>
  has ? '2px solid var(--wall-color)' : '2px solid transparent'

const KEY_DIR = {
  ArrowUp: 'top',
  ArrowDown: 'bottom',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  w: 'top',
  s: 'bottom',
  a: 'left',
  d: 'right'
}

export const Game = ({ gameCountries, targetCountry, onCheck, onBack }) => {
  const [maze, setMaze] = useState([])
  const [doors, setDoors] = useState([])
  const [player, setPlayer] = useState({ x: 0, y: 0 })
  const [openedDoors, setOpenedDoors] = useState(new Set())
  const [isShaking, setIsShaking] = useState(false)
  const [startTime, setStartTime] = useState(null)
  const [now, setNow] = useState(Date.now())
  const [muted, setMutedState] = useState(false)
  const [showIntro, setShowIntro] = useState(true)
  const mazeRef = useRef(null)
  const playerRef = useRef({ x: 0, y: 0 })

  const { play, setMuted } = useSound()

  const {
    applyPenalty,
    reset: resetPenalties,
    mazeStyle,
    shakeKey,
    announcement,
    activeEffects,
    invertLR,
    invertUD,
    mistakeCount,
    darkness,
    shuffleDoorsKey
  } = usePenalties()

  // Derived — no separate state needed
  const doorAtPos =
    doors.find(
      d =>
        d.cell.x === player.x &&
        d.cell.y === player.y &&
        !openedDoors.has(d.country.name)
    ) ?? null

  // Keep playerRef in sync for wall detection in handleKeyDown
  useEffect(() => {
    playerRef.current = player
  }, [player])

  // Play door-approach chime once per door cell
  const prevDoorNameRef = useRef(null)
  useEffect(() => {
    const name = doorAtPos?.country.name ?? null
    if (name && name !== prevDoorNameRef.current) play('door')
    prevDoorNameRef.current = name
  }, [doorAtPos])

  // Trigger shake animation + penalty sound whenever shakeKey changes
  useEffect(() => {
    if (shakeKey === 0) return
    setIsShaking(true)
    play('penalty')
    const t = setTimeout(() => setIsShaking(false), 500)
    return () => clearTimeout(t)
  }, [shakeKey])

  // Shuffle door-country assignments when the penalty fires (keep opened doors in place)
  useEffect(() => {
    if (shuffleDoorsKey === 0) return
    setDoors(prev => {
      const opened = prev.filter(d => openedDoors.has(d.country.name))
      const active = prev.filter(d => !openedDoors.has(d.country.name))
      const shuffledCountries = [...active.map(d => d.country)].sort(
        () => Math.random() - 0.5
      )
      return [
        ...opened,
        ...active.map((d, i) => ({
          cell: d.cell,
          country: shuffledCountries[i]
        }))
      ]
    })
  }, [shuffleDoorsKey])

  // Live timer tick
  useEffect(() => {
    if (!startTime) return
    setNow(Date.now())
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [startTime])

  useEffect(() => {
    if (!gameCountries?.length) return
    const { grid, deadEnds } = generateMaze(COLS, ROWS)
    setMaze(grid)
    setDoors(
      gameCountries
        .slice(0, deadEnds.length)
        .map((country, i) => ({ cell: deadEnds[i], country }))
    )
    setPlayer({ x: 0, y: 0 })
    setOpenedDoors(new Set())
    resetPenalties()
    setShowIntro(true)
    setStartTime(null)
    setNow(Date.now())
    setTimeout(() => mazeRef.current?.focus(), 50)
  }, [gameCountries])

  const enterDoor = useCallback(() => {
    if (!doorAtPos) return
    setOpenedDoors(prev => new Set([...prev, doorAtPos.country.name]))
    if (doorAtPos.country.name !== targetCountry?.name) {
      play('wrongDoor')
      applyPenalty()
    } else {
      play('correctDoor')
    }
    const elapsed = Math.floor((Date.now() - (startTime ?? Date.now())) / 1000)
    onCheck(doorAtPos.country, elapsed, mistakeCount)
  }, [
    doorAtPos,
    targetCountry,
    applyPenalty,
    onCheck,
    startTime,
    mistakeCount,
    play
  ])

  const handleKeyDown = useCallback(
    e => {
      if (e.key === 'Enter') {
        enterDoor()
        return
      }
      if (e.key === 'Escape') {
        onBack()
        return
      }
      let dir = KEY_DIR[e.key]
      if (!dir || !maze.length) return
      e.preventDefault()
      if (invertLR) {
        if (dir === 'left') dir = 'right'
        else if (dir === 'right') dir = 'left'
      }
      if (invertUD) {
        if (dir === 'top') dir = 'bottom'
        else if (dir === 'bottom') dir = 'top'
      }
      // Play step or wall sound before updating state
      const curCell = maze[playerRef.current.y]?.[playerRef.current.x]
      if (!curCell || curCell.walls[dir]) {
        play('wall')
      } else {
        play('step')
      }
      setPlayer(prev => {
        const cell = maze[prev.y]?.[prev.x]
        if (!cell || cell.walls[dir]) return prev
        const [dx, dy] = DIRS[dir]
        return { x: prev.x + dx, y: prev.y + dy }
      })
    },
    [maze, enterDoor, invertLR, invertUD, onBack, play]
  )

  const elapsedSecs = startTime ? Math.floor((now - startTime) / 1000) : 0
  const fmtTime = s =>
    `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`

  if (!gameCountries?.length) return null

  return (
    <div className={`maze-wrapper${isShaking ? ' maze-wrapper--shake' : ''}`}>
      {showIntro && (
        <StartScreen
          targetCountry={targetCountry}
          onStart={() => {
            setShowIntro(false)
            setStartTime(Date.now())
            setTimeout(() => mazeRef.current?.focus(), 50)
          }}
        />
      )}

      <PenaltyBanner
        announcement={announcement}
        activeEffects={activeEffects}
      />

      <div className='maze-header'>
        <div className='maze-hud-left'>
          <div className='maze-hud-stat'>
            <span className='maze-hud-label'>⏱ Temps</span>
            <span className='maze-hud-value'>{fmtTime(elapsedSecs)}</span>
          </div>
          <div className='maze-hud-stat'>
            <span className='maze-hud-label'>💥 Erreurs</span>
            <span
              className={`maze-hud-value${
                mistakeCount > 0 ? ' maze-hud-value--errors' : ''
              }`}
            >
              {mistakeCount}
            </span>
          </div>
        </div>

        <p className='maze-objective'>
          <img
            src={targetCountry?.flag}
            alt={targetCountry?.name}
            className='maze-target-flag'
          />
          &nbsp;<strong className='maze-target'>{targetCountry?.name}</strong>
        </p>

        <p className='maze-esc-hint'>[ ESC ] quitter</p>

        <button
          className={`maze-mute-btn${muted ? ' maze-mute-btn--muted' : ''}`}
          onClick={() =>
            setMutedState(m => {
              setMuted(!m)
              return !m
            })
          }
          title={muted ? 'Activer le son' : 'Couper le son'}
        >
          {muted ? '🔇' : '🔊'}
        </button>
      </div>

      {doorAtPos && (
        <div className='maze-door-banner'>
          <span>🚪 </span>
          <span className='maze-enter-hint'>Entrée ⏎</span>
        </div>
      )}

      <div
        ref={mazeRef}
        className='maze-grid'
        tabIndex={0}
        onKeyDown={handleKeyDown}
        style={{
          width: COLS * CELL_SIZE,
          height: ROWS * CELL_SIZE,
          ...mazeStyle
        }}
      >
        {maze.flat().map(cell => {
          const door = doors.find(
            d => d.cell.x === cell.x && d.cell.y === cell.y
          )
          const isPlayer = player.x === cell.x && player.y === cell.y
          const isTarget = door?.country.name === targetCountry?.name

          return (
            <div
              key={`${cell.x}-${cell.y}`}
              className={[
                'maze-cell',
                door ? (isTarget ? 'maze-cell--door' : 'maze-cell--door') : '',
                isPlayer ? 'maze-cell--player' : ''
              ].join(' ')}
              style={{
                position: 'absolute',
                left: cell.x * CELL_SIZE,
                top: cell.y * CELL_SIZE,
                width: CELL_SIZE,
                height: CELL_SIZE,
                boxSizing: 'border-box',
                borderTop: wallStyle(cell.walls.top),
                borderLeft: wallStyle(cell.walls.left),
                borderRight:
                  cell.x === COLS - 1 ? wallStyle(cell.walls.right) : 'none',
                borderBottom:
                  cell.y === ROWS - 1 ? wallStyle(cell.walls.bottom) : 'none'
              }}
            >
              {door &&
                !isPlayer &&
                (openedDoors.has(door.country.name) ? (
                  <img
                    src={door.country.flag}
                    alt={door.country.name}
                    className='maze-cell__flag'
                  />
                ) : (
                  <span className='maze-cell__door-icon'>🚪</span>
                ))}
              {isPlayer && (
                <span className='maze-cell__player-icon'>
                  {doorAtPos ? '🔑' : '🐇'}
                </span>
              )}
            </div>
          )
        })}

        {/* Flashlight darkness overlay */}
        {darkness && (
          <div
            className='maze-flashlight'
            style={{
              background: `radial-gradient(circle 90px at ${
                (player.x + 0.5) * CELL_SIZE
              }px ${
                (player.y + 0.5) * CELL_SIZE
              }px, transparent 0%, rgba(0,0,0,0.92) 55%, rgba(0,0,0,0.99) 100%)`
            }}
          />
        )}
      </div>
    </div>
  )
}
