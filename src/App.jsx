import { useState } from 'react'

function App() {
  const [movie, setMovie] = useState('')
  const [recommendations, setRecommendations] = useState([])
  const [movieDetails, setMovieDetails] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!movie.trim()) return

    setLoading(true)
    setError('')
    setRecommendations([])

    try {
      const response = await fetch('https://cine-match-predictor.vercel.app/recommend', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ movie }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to get recommendations')
      }


      setMovieDetails(data.movie)
      setRecommendations(data.recommendations)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app-container">
      <header className="fade-in">
        <h1>CineMatch Predictor</h1>
        <p className="subtitle">Discover your next favorite movie</p>
      </header>

      <form className="search-container fade-in" style={{ animationDelay: '0.1s' }} onSubmit={handleSearch}>
        <input
          type="text"
          className="search-input"
          placeholder="Enter a movie title (e.g. Avatar, Inception)..."
          value={movie}
          onChange={(e) => setMovie(e.target.value)}
        />
        <button type="submit" className="search-button" disabled={loading || !movie.trim()}>
          {loading ? 'Searching...' : 'Find Matches'}
        </button>
      </form>

      {error && (
        <div style={{ color: '#f85149', textAlign: 'center', marginBottom: '2rem' }} className="fade-in">
          {error}
        </div>
      )}

      {loading && (
        <div className="loader-container">
          <div className="spinner"></div>
        </div>
      )}


      {!loading && movieDetails && (
        <div className="selected-movie-container fade-in">
          <h2 className="section-title">Selected Movie</h2>

          <div className="selected-movie-card">

            <div className="poster-section">
              <img
                src={movieDetails.poster}
                alt={movieDetails.title}
                className="selected-movie-poster"
              />
            </div>

            <div className="details-section">

              <h2 className="selected-movie-title">
                {movieDetails.title}
              </h2>

              <p className="movie-meta">
                ⭐ {movieDetails.rating} | {movieDetails.year}
              </p>

              <p className="movie-overview">
                {movieDetails.overview}
              </p>

            </div>

          </div>
        </div>
      )}
      {!loading && recommendations.length > 0 && (
        <div className="recommendations-grid">
          {recommendations.map((rec, index) => (
            <div
              key={rec.title}
              className="movie-card fade-in"
              style={{ animationDelay: `${0.1 + index * 0.05}s` }}
            >
              <div className="">
                {rec.poster === "https://via.placeholder.com/500x750.png?text=No+Poster" ? (

                  <div className="no-poster-box">
                    {`${rec.title} `}
                  </div>

                ) : (

                  <img
                    src={rec.poster}
                    alt={`${rec.title} poster`}
                    className="movie-poster"
                  />

                )}
                {/* <img
                  src={rec.poster}
                  alt={`${rec.title} poster`}
                  className="movie-poster"
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/500x750.png?text=No+Poster"
                  }}
                /> */}
              </div>

              <div className="movie-info">
                <h3 className="movie-title">{rec.title}</h3>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default App
