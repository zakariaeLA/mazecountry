import { useEffect, useState, useMemo } from 'react'
import { fetchAllCountries } from '../services/api'

export const useCountries = () => {
  const [countries, setCountries] = useState([])
  const [search, setSearch] = useState('')
  const [region, setRegion] = useState('')
  const [sortOrder, setSortOrder] = useState('')

  const filteredCountries = useMemo(() => {
    let result = countries.filter(country => {
      const matchSearch = country.name
        .toLowerCase()
        .includes(search.toLowerCase())

      const matchRegion = region === '' || country.region === region

      return matchSearch && matchRegion
    })

    if (sortOrder === 'asc') {
      result.sort((a, b) => a.name.localeCompare(b.name))
    }

    if (sortOrder === 'desc') {
      result.sort((a, b) => b.name.localeCompare(a.name))
    }

    return result
  }, [countries, search, region, sortOrder])

  const handleReset = () => {
    setSearch('')
    setRegion('')
  }

  useEffect(() => {
    fetchAllCountries().then(data => {
      setCountries(data)
    })
  }, [])

  return {
    countries,
    setCountries,
    filteredCountries,
    search,
    setSearch,
    region,
    setRegion,
    sortOrder,
    setSortOrder,
    handleReset,
  }
}
