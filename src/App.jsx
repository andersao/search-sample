import { useState, useEffect, useCallback } from 'react'
import SearchBar from './components/SearchBar'
import SearchResults from './components/SearchResults'
import { searchAutocomplete } from './api'
import './App.css'

function App() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const performSearch = useCallback(async (searchQuery) => {
    if (!searchQuery.trim()) {
      setResults([])
      return
    }

    setLoading(true)
    setError(null)

    try {
      const data = await searchAutocomplete(searchQuery)
      setResults(data || [])
    } catch (err) {
      setError(err.message)
      setResults([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      performSearch(query)
    }, 300) // Debounce search by 300ms

    return () => clearTimeout(timeoutId)
  }, [query, performSearch])

  const handleClear = () => {
    setQuery('')
    setResults([])
  }

  const handleBack = () => {
    setQuery('')
    setResults([])
  }

  return (
    <div className="app">
      <div className="phone-container">
        <div className="status-bar">
          <span className="time">9:41</span>
          <div className="status-icons">
            <span className="signal">📶</span>
            <span className="wifi">📶</span>
            <span className="battery">🔋</span>
          </div>
        </div>
        
        <div className="search-container">
          <SearchBar
            query={query}
            onQueryChange={setQuery}
            onClear={handleClear}
            onBack={handleBack}
          />
          <SearchResults
            results={results}
            loading={loading}
            error={error}
            query={query}
          />
        </div>
      </div>
    </div>
  )
}

export default App

