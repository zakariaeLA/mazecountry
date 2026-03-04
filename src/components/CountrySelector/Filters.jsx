import './Filters.css'

export const Filters = ({
  search,
  setSearch,
  region,
  setRegion,
  sortOrder,
  setSortOrder,
  handleReset
}) => {
  return (
    <div className='filters'>
      <input
        type='text'
        placeholder='Rechercher un pays...'
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <select value={region} onChange={e => setRegion(e.target.value)}>
        <option value=''>Toutes les régions</option>
        <option value='Africa'>Afrique</option>
        <option value='Americas'>Amériques</option>
        <option value='Asia'>Asie</option>
        <option value='Europe'>Europe</option>
        <option value='Oceania'>Océanie</option>
      </select>
      <select value={sortOrder} onChange={e => setSortOrder(e.target.value)}>
        <option value=''>Trier par nom</option>
        <option value='asc'>A - Z</option>
        <option value='desc'>Z - A</option>
      </select>
      <button
        onClick={() => {
          setSearch('')
          setRegion('')
        }}
      >
        Réinitialiser
      </button>
    </div>
  )
}
