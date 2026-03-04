import { useState } from 'react'
import { CountryCard } from './components/CountrySelector/CountryCard'
import './App.css'
import logo from './assets/logo.png'
import { Filters } from './components/CountrySelector/filters'
import { useCountries } from './utils/useCountries'
import { Game } from './components/MazeGame/Game'
import { VictoryScreen } from './components/VictoryScreen/VictoryScreen'

function App () {
  const {
    countries,
    setCountries,
    filteredCountries,
    search,
    setSearch,
    region,
    setRegion,
    sortOrder,
    setSortOrder,
    handleReset
  } = useCountries()

  const [screen, setScreen] = useState('select')
  const [gameCountries, setGameCountries] = useState([])
  const [targetCountry, setTargetCountry] = useState(null)
  const [victoryStats, setVictoryStats] = useState({ time: 0, mistakes: 0 })

  const chooseCountry = country => {
    const others = [...countries]
      .filter(c => c.name !== country.name)
      .sort(() => Math.random() - 0.5)
      .slice(0, 14)
    setTargetCountry(country)
    setGameCountries([country, ...others].sort(() => Math.random() - 0.5))
    setScreen('game')
  }

  const checkCountry = (country, elapsed, mistakes) => {
    if (country.name === targetCountry.name) {
      setVictoryStats({ time: elapsed, mistakes })
      setScreen('victory')
    }
  }

  const playAgain = () => {
    setScreen('select')
    setGameCountries([])
    setTargetCountry(null)
    setVictoryStats({ time: 0, mistakes: 0 })
  }

  if (screen === 'game')
    return (
      <Game
        gameCountries={gameCountries}
        targetCountry={targetCountry}
        onCheck={checkCountry}
        onBack={() => setScreen('select')}
      />
    )

  return (
    <div>
      <header className='app-header'>
        <img src={logo} alt='Inverted Maze' className='app-logo' />
        <div>
          <h1>Inverted Maze</h1>
          <p className='app-subtitle'>
            Choisissez un pays et trouvez sa porte dans le labyrinthe 🔍
          </p>
        </div>
      </header>

      {screen === 'victory' && (
        <VictoryScreen
          targetCountry={targetCountry}
          stats={victoryStats}
          onPlayAgain={playAgain}
        />
      )}

      <Filters
        search={search}
        setSearch={setSearch}
        region={region}
        setRegion={setRegion}
        filteredCountries={filteredCountries}
        setCountries={setCountries}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        onReset={handleReset}
      />

      <div className='cards'>
        {filteredCountries.map(country => (
          <CountryCard
            key={country.name}
            country={country}
            onChoose={chooseCountry}
          />
        ))}
      </div>
    </div>
  )
}

export default App
