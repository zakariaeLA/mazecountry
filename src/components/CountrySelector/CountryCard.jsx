import './CountryCard.css'
import { Users, MapPin, Ruler } from 'lucide-react'

export const CountryCard = ({ country, onChoose }) => {
  return (
    <div className='glass-card country-card'>
      <div className='country-card__media'>
        <img
          src={country.flag}
          alt={`Drapeau de ${country.name}`}
          className='country-card__image'
        />
        <div className='country-card__overlay' />
      </div>

      <h3 className='country-card__title'>{country.name}</h3>

      <div className='country-card__meta'>
        <div className='country-card__meta-row'>
          <Users size={14} className='country-card__icon--primary' />
          <span>{country.population.toLocaleString()} habitants</span>
        </div>
        <div className='country-card__meta-row'>
          <MapPin size={14} className='country-card__icon--secondary' />
          <span>{country.region}</span>
        </div>
        <div className='country-card__meta-row'>
          <Ruler size={14} className='country-card__icon--accent' />
          <span>{country.area.toLocaleString()} km²</span>
        </div>
      </div>

      <button
        className='country-card__button'
        onClick={() => onChoose(country)}
      >
        Choisir
      </button>
    </div>
  )
}
