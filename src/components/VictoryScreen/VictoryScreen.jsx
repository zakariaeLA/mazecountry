import './VictoryScreen.css'

const formatTime = s => {
  const m = Math.floor(s / 60)
  const sec = s % 60
  return m > 0 ? `${m}m ${sec}s` : `${sec}s`
}

export const VictoryScreen = ({ targetCountry, stats, onPlayAgain }) => (
  <div className='victory-overlay'>
    <div className='victory-card glass-card'>
      <div className='victory-emoji'>🎉</div>
      <h1 className='victory-title'>Bravo !</h1>
      <p className='victory-subtitle'>Vous avez trouvé la bonne porte !</p>

      <div className='victory-country'>
        <img
          src={targetCountry.flag}
          alt={targetCountry.name}
          className='victory-flag'
        />
        <span className='victory-country-name'>{targetCountry.name}</span>
      </div>

      <div className='victory-meta'>
        <span>🌍 {targetCountry.region}</span>
        <span>👥 {targetCountry.population.toLocaleString()} hab.</span>
        <span>📐 {targetCountry.area.toLocaleString()} km²</span>
      </div>

      <div className='victory-stats'>
        <div className='victory-stat'>
          <span className='victory-stat__icon'>⏱️</span>
          <span className='victory-stat__value'>{formatTime(stats.time)}</span>
          <span className='victory-stat__label'>Temps</span>
        </div>
        <div className='victory-stat'>
          <span className='victory-stat__icon'>
            {stats.mistakes === 0 ? '🌟' : '💥'}
          </span>
          <span className='victory-stat__value'>{stats.mistakes}</span>
          <span className='victory-stat__label'>
            Erreur{stats.mistakes !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {stats.mistakes === 0 && (
        <p className='victory-perfect'>Partie parfaite ! 🏆</p>
      )}

      <button className='victory-btn' onClick={onPlayAgain}>
        Rejouer
      </button>
    </div>
  </div>
)
