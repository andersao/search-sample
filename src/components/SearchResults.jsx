import { useState } from 'react'
import './SearchResults.css'

function SearchResults({ results, loading, error, query }) {
  if (error) {
    return (
      <div className="search-results">
        <div className="error-message">Error: {error}</div>
      </div>
    )
  }

  if (loading && !query) {
    return null
  }

  if (loading) {
    return (
      <div className="search-results">
        {query && (
          <div className="result-item">
            <svg className="result-icon search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8"/>
              <path d="m21 21-4.35-4.35"/>
            </svg>
            <span className="result-text">{query}</span>
          </div>
        )}
        {query && (
          <div className="loading-placeholders">
            <div className="placeholder-item"></div>
            <div className="placeholder-item"></div>
            <div className="placeholder-item"></div>
          </div>
        )}
      </div>
    )
  }

  if (!query) {
    return null
  }

  return (
    <div className="search-results">
      {query && (
        <div className="result-item">
          <svg className="result-icon search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
          <span className="result-text">{query}</span>
        </div>
      )}
      {results.map((item) => (
        <ResultItem key={`${item.type}-${item.id}`} item={item} />
      ))}
    </div>
  )
}

function ResultItem({ item }) {
  const [imageError, setImageError] = useState(false)

  const getIcon = () => {
    if (item.type === 'category') {
      return (
        <svg className="result-icon category-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="3" cy="6" r="2"/>
          <line x1="7" y1="6" x2="21" y2="6"/>
          <circle cx="3" cy="12" r="2"/>
          <line x1="7" y1="12" x2="21" y2="12"/>
          <circle cx="3" cy="18" r="2"/>
          <line x1="7" y1="18" x2="21" y2="18"/>
        </svg>
      )
    }
    
    if (item.type === 'user') {
      if (item.image_url && !imageError) {
        return (
          <img 
            src={item.image_url} 
            alt={item.title}
            className="result-icon user-avatar"
            onError={() => setImageError(true)}
          />
        )
      }
      // Fallback avatar if no image or image failed to load
      return (
        <div className="result-icon user-avatar-placeholder">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        </div>
      )
    }
    
    return (
      <svg className="result-icon search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="8"/>
        <path d="m21 21-4.35-4.35"/>
      </svg>
    )
  }

  const getHighlightedTitle = () => {
    if (item.highlight && item.highlight.title) {
      return { __html: item.highlight.title }
    }
    return { __html: item.title }
  }

  return (
    <div className="result-item">
      {getIcon()}
      <div className="result-content">
        <div 
          className="result-title"
          dangerouslySetInnerHTML={getHighlightedTitle()}
        />
        {item.subtitle && (
          <div className="result-subtitle">{item.subtitle}</div>
        )}
      </div>
    </div>
  )
}

export default SearchResults

