const API_URL =
  'https://restcountries.com/v3.1/all?fields=name,flags,population,region,area'

export const fetchAllCountries = async () => {
  try {
    const response = await fetch(API_URL)
    const data = await response.json()
    return data.map(country => ({
      name: country.name.common,
      flag: country.flags.png,
      population: country.population,
      region: country.region,
      area: country.area
    }))
  } catch (error) {
    console.error('Erreur API:', error)
    return []
  }
}
