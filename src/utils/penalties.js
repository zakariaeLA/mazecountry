// PERMANENT EFFECTS 
// These accumulate and make the maze progressively harder.
export const PERMANENT_EFFECTS = [
  {
    id: 'blur',
    label: '🌫️ Vision trouble',
    msg: 'Tu aurais dû mettre tes lunettes avant de jouer.',
    stackable: true // each wrong door adds +2px blur
  },
  {
    id: 'rotate',
    label: '🌀 Orientation désactivée',
    msg: 'Ton GPS interne vient de crasher. Recalcul impossible.',
    stackable: true // each wrong door adds +4°
  },
  {
    id: 'invertLR',
    label: '↔️ Gauche = Droite',
    msg: 'Tes mains ont été échangées pendant que tu dormais.',
    stackable: false
  },
  {
    id: 'invertUD',
    label: '↕️ Haut = Bas',
    msg: 'Tu marches sur le plafond. Sympas les chaussures.',
    stackable: false
  },
  {
    id: 'zoom',
    label: '🔍 Super Zoom™',
    msg: 'Bienvenue dans le monde microscopique des fourmis.',
    stackable: false
  },
  
]

// PRANK EFFECTS
// Temporary, purely for comedic effect. No lasting game change.
export const PRANK_EFFECTS = [
  {
    id: 'fakeCountdown',
    label: '💣 AUTODESTRUCTION IMMINENTE',
    msg: 'Le labyrinthe va exploser dans 3... 2... 1... BOOM !',
    duration: 4500
  },
  {
    id: 'fakeVictory',
    label: '🎉 FÉLICITATIONS !!!',
    msg: 'Vous avez trouvé la bonne porte ! Bravo Champion !\n\n...\n\nHaha non. Retourne chercher.',
    duration: 4000
  },
  {
    id: 'darkness',
    label: '🌑 PANNE DE COURANT',
    msg: 'EDF présente ses excuses pour la coupure de service. 😇\nLumière dans quelques secondes...',
    duration: 4000,
    darknessDuration: 12000,
    sideEffect: 'darkness'
  },
  {
    id: 'fakeSave',
    label: '💾 SAUVEGARDE CORROMPUE',
    msg: 'Sauvegarde auto... Erreur !\nRetour au début ',
    duration: 3000
  },
  {
    id: 'shuffleDoors',
    label: '🔀 TÉLÉPORTATION DES PORTES',
    msg: 'Les portes ont pris des vacances et échangé leurs places. Bonne chance pour les retrouver !',
    duration: 3200,
    sideEffect: 'shuffleDoors'
  }
]

/**
 * Pick a random effect to apply on a mistake.
 * the more mistakes, the higher the chance to get a prank instead of a permanent effect.
 * - Early mistakes: prefer permanent effects (make game harder)
 * - Later mistakes: mix in more pranks for chaos
 */
export const pickEffect = (stacks, mistakeCount) => {
  const prankChance = Math.min(0.2 + mistakeCount * 0.08, 0.6)
  const isPrank = Math.random() < prankChance

  if (isPrank) {
    return PRANK_EFFECTS[Math.floor(Math.random() * PRANK_EFFECTS.length)]
  }

  // Filter out non-stackable effects already active
  const available = PERMANENT_EFFECTS.filter(e => e.stackable || !stacks[e.id])
  // Fallback to pranks if all permanent are maxed
  if (!available.length)
    return PRANK_EFFECTS[Math.floor(Math.random() * PRANK_EFFECTS.length)]

  return available[Math.floor(Math.random() * available.length)]
}

/**
 * Compute maze inline style from stacks.
 * stacks = { blur: 2, rotate: 1, invertLR: 1, zoom: 1 ... }
 */
export const computeMazeStyle = stacks => {
  const filters = []
  const transforms = []

  if (stacks.blur) filters.push(`blur(${stacks.blur * 2}px)`)
  // darkness is now handled in Game.jsx 
  if (stacks.rotate) transforms.push(`rotate(${stacks.rotate * 4}deg)`)
  if (stacks.zoom) transforms.push('scale(1.28)')

  return {
    filter: filters.length ? filters.join(' ') : undefined,
    transform: transforms.length ? transforms.join(' ') : undefined,
    transition: 'filter 0.5s ease, transform 0.6s ease'
  }
}
