import './StartScreen.css'

const Key = ({ label, wide, tall, empty }) => (
  <div
    className={[
      'key',
      wide ? 'key--wide' : '',
      tall ? 'key--tall' : '',
      empty ? 'key--empty' : ''
    ]
      .filter(Boolean)
      .join(' ')}
  >
    {!empty && <span className='key-label'>{label}</span>}
  </div>
)

export const StartScreen = ({ targetCountry, onStart }) => (
  <div className='start-overlay'>
    <div className='start-card glass-card'>
      <div className='start-flag-row'>
        <img
          src={targetCountry?.flag}
          alt={targetCountry?.name}
          className='start-flag'
        />
        <div>
          <p className='start-goal-label'>Trouve la porte de</p>
          <p className='start-country-name'>{targetCountry?.name}</p>
        </div>
      </div>

      <p className='start-section-title'>Déplacement</p>

      <div className='start-controls'>
        {/* WASD cluster */}
        <div className='key-cluster'>
          <p className='cluster-label'>WASD</p>
          <div className='key-grid'>
            <Key empty />
            <Key label='W' />
            <Key empty />
            <Key label='A' />
            <Key label='S' />
            <Key label='D' />
          </div>
        </div>

        <div className='start-or'>ou</div>

        {/* Arrow cluster */}
        <div className='key-cluster'>
          <p className='cluster-label'>Flèches</p>
          <div className='key-grid'>
            <Key empty />
            <Key label='↑' />
            <Key empty />
            <Key label='←' />
            <Key label='↓' />
            <Key label='→' />
          </div>
        </div>
      </div>

      <p className='start-section-title'>Interagir</p>

      <div className='start-enter-row'>
        <Key label='Enter ⏎' wide />
        <span className='start-enter-desc'>Entrer dans une porte</span>
      </div>

      <div className='start-enter-row'>
        <Key label='Esc' />
        <span className='start-enter-desc'>Quitter la partie</span>
      </div>

      <button className='start-btn' onClick={onStart}>
        Commencer 🚀
      </button>
    </div>
  </div>
)
