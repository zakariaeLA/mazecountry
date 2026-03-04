import './GameDoor.css'

export const GameDoor = ({ country, onSelect }) => {
  return (
    <div className='game-door' onClick={onSelect}>
      <div className='door-front'>
        <span>🚪</span>
      </div>
    </div>
  )
}
