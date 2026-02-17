import { useState } from 'react'
import axios from 'axios'
import { ArrowRight, Loader2, Copy, Check } from 'lucide-react'
import logo from './logo.png'
import './App.css'

function App() {
  const [url, setUrl] = useState('')
  const [keyword, setKeyword] = useState('')
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState(null)
  const [currentMeta, setCurrentMeta] = useState(null)
  const [error, setError] = useState(null)
  const [copiedIndex, setCopiedIndex] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResults(null)
    setCurrentMeta(null)

    try {
      const response = await axios.post(
        '/webhook-test/seo-metadata-agent',
        {
          url,
          keyword
        },
        {
          headers: {
            'Content-Type': 'application/json'
          }
        }
      )
      
      const data = response.data
      
      if (data.suggestions) {
        setResults(data.suggestions)
      } else if (data.variations) {
        setResults(data.variations)
      } else if (Array.isArray(data)) {
        setResults(data)
      }
      
      if (data.current) {
        setCurrentMeta(data.current)
      }

    } catch (err) {
      console.error(err)
      setError('Failed to fetch suggestions. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  return (
    <div className="container">
      <header className="header">
        <div className="logo">
          <img src={logo} alt="SEO Agent Logo" className="site-logo" />
          <h1>SEO Metadata Agent</h1>
        </div>
        <p className="subtitle">Generate optimized titles and descriptions for your content.</p>
      </header>

      <main>
        <form onSubmit={handleSubmit} className="search-form">
          <div className="form-group">
            <label htmlFor="url">Target URL</label>
            <input
              id="url"
              type="url"
              placeholder="https://example.com/page"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="keyword">Focus Keyword</label>
            <input
              id="keyword"
              type="text"
              placeholder="e.g. leather bags"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading} className="submit-btn">
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Generating...
              </>
            ) : (
              <>
                Generate Metadata
                <ArrowRight size={20} />
              </>
            )}
          </button>
        </form>

        {error && <div className="error-message">{error}</div>}

        {currentMeta && (
          <div className="current-meta-section">
            <h2>Current Metadata</h2>
            <div className="result-card current-card">
              <div className="card-content">
                <div className="field-group">
                  <label>Current Title</label>
                  <p className="field-value title-value">{currentMeta.title}</p>
                  <span className="char-count">
                    {currentMeta.titleLength} chars 
                    {currentMeta.keywordInTitle !== undefined && (
                      <span className={currentMeta.keywordInTitle ? "status-success" : "status-warning"}>
                        {currentMeta.keywordInTitle ? " • Keyword found" : " • Keyword missing"}
                      </span>
                    )}
                  </span>
                </div>
                <div className="field-group">
                  <label>Current Description</label>
                  <p className="field-value description-value">{currentMeta.description}</p>
                  <span className="char-count">
                    {currentMeta.descriptionLength} chars
                    {currentMeta.keywordInDescription !== undefined && (
                      <span className={currentMeta.keywordInDescription ? "status-success" : "status-warning"}>
                        {currentMeta.keywordInDescription ? " • Keyword found" : " • Keyword missing"}
                      </span>
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {results && (
          <div className="results-section">
            <h2>Generated Suggestions</h2>
            <div className="cards-grid">
              {results.map((item, index) => (
                <div key={index} className="result-card">
                  <div className="card-header">
                    <span className="badge">Option {index + 1}</span>
                  </div>
                  
                  <div className="card-content">
                    <div className="field-group">
                      <label>Title Tag</label>
                      <div className="copy-wrapper">
                         <p className="field-value title-value">{item.title || "No Title"}</p>
                         <button onClick={() => copyToClipboard(item.title, `title-${index}`)} className="copy-btn" title="Copy Title">
                           {copiedIndex === `title-${index}` ? <Check size={16} /> : <Copy size={16} />}
                         </button>
                      </div>
                    </div>

                    <div className="field-group">
                      <label>Meta Description</label>
                      <div className="copy-wrapper">
                        <p className="field-value description-value">{item.description}</p>
                        <button onClick={() => copyToClipboard(item.description, `desc-${index}`)} className="copy-btn" title="Copy Description">
                           {copiedIndex === `desc-${index}` ? <Check size={16} /> : <Copy size={16} />}
                        </button>
                      </div>
                      <span className="char-count">{item.description?.length || 0} characters</span>
                    </div>

                    <div className="reasoning-box">
                      <strong>Why this works:</strong>
                      <p>{item.reasoning}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
