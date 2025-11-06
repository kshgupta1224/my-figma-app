import { useState, useEffect } from 'react'
import DefaultPage from './pages/DefaultPage'
import EvaluatingPage from './pages/EvaluatingPage'
import ResultsPage from './pages/ResultsPage'
import './App.css'

type Page = 'default' | 'evaluating' | 'results'

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('default')

  // Handle navigation from Evaluating to Results after 10 seconds
  useEffect(() => {
    if (currentPage === 'evaluating') {
      const timer = setTimeout(() => {
        setCurrentPage('results')
      }, 10000) // 10 seconds

      return () => clearTimeout(timer)
    }
  }, [currentPage])

  const handleEvaluateClick = () => {
    setCurrentPage('evaluating')
  }

  const handleStopEvaluation = () => {
    // Stop evaluation - could navigate back or stay on page
    // For now, we'll just allow the timer to continue
  }

  return (
    <div className="app">
      {currentPage === 'default' && (
        <DefaultPage onEvaluateClick={handleEvaluateClick} />
      )}
      {currentPage === 'evaluating' && (
        <EvaluatingPage onStop={handleStopEvaluation} />
      )}
      {currentPage === 'results' && (
        <ResultsPage />
      )}
    </div>
  )
}

export default App