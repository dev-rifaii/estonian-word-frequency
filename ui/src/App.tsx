import { MOCK_WORDS } from './mock/words'
import { WordTable } from './components/WordTable'
import { useTheme } from './contexts/ThemeContext'
import { useAuth } from './contexts/AuthContext'
import { Login } from './components/Login'
import { useState } from 'react'

function App() {
  const { theme, toggleTheme } = useTheme()
  const { user, loading, signOut } = useAuth()
  const [isLoginOpen, setIsLoginOpen] = useState(false)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-950">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  return (
    <div className="w-full h-screen flex flex-col font-sans">
      <header className="flex justify-between items-center px-6 py-3 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shrink-0">
        <div className="flex flex-col">
          <h1 className="text-xl font-bold text-gray-900 dark:text-white leading-none">Estonian Words Frequency</h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Explore common words and meanings</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors border border-gray-200 dark:border-gray-700 cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          
          {user ? (
            <>
              <span className="text-xs text-gray-500 dark:text-gray-400 hidden sm:block">{user.email}</span>
              <button 
                onClick={() => signOut()}
                className="px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-700 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 transition-colors border border-gray-200 dark:border-gray-700 text-xs font-bold cursor-pointer"
              >
                Logout
              </button>
            </>
          ) : (
            <button 
              onClick={() => setIsLoginOpen(true)}
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-all shadow-md hover:shadow-lg active:scale-[0.98] text-xs font-bold cursor-pointer"
            >
              Login
            </button>
          )}
        </div>
      </header>
      
      <main className="w-full flex-1 min-h-0 bg-white dark:bg-gray-950">
        <WordTable data={MOCK_WORDS} />
      </main>

      {isLoginOpen && !user && (
        <Login onClose={() => setIsLoginOpen(false)} />
      )}
    </div>
  )
}

export default App
