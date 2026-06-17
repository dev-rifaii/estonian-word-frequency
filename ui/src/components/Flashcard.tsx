import React, { useEffect } from 'react'
import type { Word } from '../types/types'

interface FlashcardProps {
  word: Word
  onClose: () => void
}

export const Flashcard: React.FC<FlashcardProps> = ({ word, onClose }) => {
  // Close on ESC key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Card */}
      <div className="relative w-full max-w-2xl bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="flex justify-between items-start p-6 border-b border-gray-100 dark:border-gray-800">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{word.word}</h2>
              {word.level && (
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  word.level === 'A1' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' :
                  word.level === 'A2' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300' :
                  'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                }`}>
                  {word.level}
                </span>
              )}
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 italic">
              {word.type} • {word.form} {word.isMainForm ? '(Main form)' : `(Main: ${word.mainForm})`}
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* Meanings */}
          <section>
            <h3 className="text-sm font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3">Meanings</h3>
            <div className="flex flex-wrap gap-2">
              {word.meanings.map((meaning, i) => (
                <span key={i} className="px-3 py-1.5 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-lg text-lg font-medium border border-blue-100 dark:border-blue-800/50">
                  {meaning}
                </span>
              ))}
            </div>
          </section>

          {/* Other Forms */}
          {word.otherForms && word.otherForms.length > 0 && (
            <section>
              <h3 className="text-sm font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3">Other Forms</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {word.otherForms.map((form, i) => (
                  <div key={i} className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-100 dark:border-gray-800">
                    <p className="text-sm font-bold text-gray-900 dark:text-white">{form.word}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{form.form}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Examples */}
          {word.examples && word.examples.length > 0 && (
            <section>
              <h3 className="text-sm font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3">Example Sentences</h3>
              <div className="space-y-4">
                {word.examples.map((example, i) => (
                  <div key={i} className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border-l-4 border-blue-500">
                    <p className="text-lg text-gray-900 dark:text-white leading-relaxed">{example.sentenceEE}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 italic">{example.sentenceEN}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 bg-gray-50 dark:bg-gray-800/30 border-t border-gray-100 dark:border-gray-800 flex justify-between items-center shrink-0">
          <div className="text-xs text-gray-500 dark:text-gray-400">
            Frequency Index: <span className="font-semibold text-gray-700 dark:text-gray-300">#{word.frequencyIndex}</span>
          </div>
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all shadow-lg shadow-blue-500/20 active:scale-95 cursor-pointer"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  )
}
