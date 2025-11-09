import { useState } from 'react'
import Head from 'next/head'

export default function Home() {
  const [documentText, setDocumentText] = useState('')
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState(null)
  const [error, setError] = useState(null)

  const handleAnalyze = async () => {
    if (!documentText.trim()) {
      setError('Please enter some document text to analyze')
      return
    }

    setLoading(true)
    setError(null)
    setResults(null)

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: documentText }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to analyze document')
      }

      setResults(data)
    } catch (err) {
      setError(err.message || 'An error occurred while analyzing the document')
    } finally {
      setLoading(false)
    }
  }

  // Mock dashboard data
  const dashboardData = {
    totalDocuments: 1247,
    averageRiskScore: 42,
    mostCommonType: 'Loan Agreement',
  }

  return (
    <>
      <Head>
        <title>LegalMitra – AI Legal Document Identifier</title>
        <meta name="description" content="AI-powered legal document analysis for Indian documents" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        {/* Header */}
        <header className="bg-white shadow-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center space-x-3">
              <div className="bg-primary-600 text-white rounded-lg p-2">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h1 className="text-3xl font-bold text-gray-900">LegalMitra</h1>
              <span className="text-sm text-gray-500 mt-2">AI Legal Document Identifier</span>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content Area */}
            <div className="lg:col-span-2 space-y-6">
              {/* Input Section */}
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                  Paste Your Document Text
                </h2>
                <textarea
                  value={documentText}
                  onChange={(e) => setDocumentText(e.target.value)}
                  placeholder="Paste your loan agreement, land papers, business registration, or any legal document text here..."
                  className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                />
                <button
                  onClick={handleAnalyze}
                  disabled={loading}
                  className="mt-4 w-full bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Analyzing Document...</span>
                    </>
                  ) : (
                    <span>Analyze Document</span>
                  )}
                </button>
                {error && (
                  <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                    {error}
                  </div>
                )}
              </div>

              {/* Results Section */}
              {results && (
                <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
                  <h2 className="text-2xl font-bold text-gray-800 border-b pb-3">
                    Analysis Results
                  </h2>

                  {/* Document Type */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">Document Type</h3>
                    <div className="inline-block bg-primary-100 text-primary-800 px-4 py-2 rounded-full font-medium">
                      {results.document_type}
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-gray-700">Summary</h3>
                    <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-1">English:</p>
                        <p className="text-gray-800">{results.summary_english}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-1">हिंदी:</p>
                        <p className="text-gray-800">{results.summary_hindi}</p>
                      </div>
                    </div>
                  </div>

                  {/* Key Clauses */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-3">Key Clauses</h3>
                    <ul className="space-y-2">
                      {results.key_clauses.map((clause, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-primary-600 mt-1">•</span>
                          <span className="text-gray-700">{clause}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Risk Points */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-3">Risk Points</h3>
                    <ul className="space-y-2">
                      {results.risk_points.map((risk, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-red-600 mt-1">⚠</span>
                          <span className="text-gray-700">{risk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Risk Score */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-3">
                      Risk Score: {results.risk_score}/100
                    </h3>
                    <div className="w-full bg-gray-200 rounded-full h-6 overflow-hidden">
                      <div
                        className={`h-6 rounded-full transition-all duration-500 ${
                          parseInt(results.risk_score) >= 70
                            ? 'bg-red-500'
                            : parseInt(results.risk_score) >= 40
                            ? 'bg-yellow-500'
                            : 'bg-green-500'
                        }`}
                        style={{ width: `${Math.min(100, Math.max(0, parseInt(results.risk_score) || 0))}%` }}
                      ></div>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">
                      {parseInt(results.risk_score) >= 70
                        ? 'High Risk - Please consult a legal expert'
                        : parseInt(results.risk_score) >= 40
                        ? 'Moderate Risk - Review carefully'
                        : 'Low Risk - Document appears safe'}
                    </p>
                  </div>

                  {/* Government Links */}
                  {results.gov_links && results.gov_links.length > 0 && (
                    <div>
                      <h3 className="text-lg font-semibold text-gray-700 mb-3">Government Resources</h3>
                      <div className="flex flex-wrap gap-3">
                        {results.gov_links.map((link, index) => {
                          const linkUrl = typeof link === 'string' ? '#' : (link.url || '#')
                          const linkTitle = typeof link === 'string' ? link : (link.title || 'Government Resource')
                          return (
                            <a
                              key={index}
                              href={linkUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-blue-50 hover:bg-blue-100 text-blue-700 px-4 py-2 rounded-lg font-medium transition duration-200 border border-blue-200"
                            >
                              {linkTitle}
                            </a>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Legal Tip Card */}
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-lg p-6">
                <div className="flex items-start space-x-3">
                  <div className="bg-yellow-400 rounded-full p-2">
                    <svg className="w-6 h-6 text-yellow-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Legal Tip</h3>
                    <p className="text-gray-700">
                      {results?.legal_tip || "Always verify the authenticity of legal documents with the issuing authority. For complex legal matters, consult a qualified lawyer who specializes in the relevant field."}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Dashboard Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-lg p-6 sticky top-8">
                <h2 className="text-xl font-bold text-gray-800 mb-6 border-b pb-3">
                  Dashboard
                </h2>
                <div className="space-y-6">
                  {/* Total Documents */}
                  <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                    <p className="text-sm text-gray-600 mb-1">Total Documents Analyzed</p>
                    <p className="text-3xl font-bold text-blue-700">{dashboardData.totalDocuments.toLocaleString()}</p>
                  </div>

                  {/* Average Risk Score */}
                  <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                    <p className="text-sm text-gray-600 mb-1">Average Risk Score</p>
                    <div className="flex items-center space-x-3">
                      <p className="text-3xl font-bold text-green-700">{dashboardData.averageRiskScore}</p>
                      <div className="flex-1 bg-gray-200 rounded-full h-3">
                        <div
                          className="bg-green-500 h-3 rounded-full"
                          style={{ width: `${dashboardData.averageRiskScore}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  {/* Most Common Type */}
                  <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                    <p className="text-sm text-gray-600 mb-1">Most Common Document Type</p>
                    <p className="text-xl font-semibold text-purple-700">{dashboardData.mostCommonType}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <p className="text-center text-gray-600 text-sm">
              © 2024 LegalMitra. AI-powered legal document analysis.
            </p>
          </div>
        </footer>
      </div>
    </>
  )
}

