'use client'

import { useState } from 'react'

interface Flashcard {
  id: string
  question: string
  answer: string
  subject: string
  difficulty: 'easy' | 'medium' | 'hard'
  lastReviewed?: Date
  nextReview?: Date
  easeFactor: number
  interval: number
  repetitions: number
}

interface AIGeneratorProps {
  subject: string
  onCardsGenerated: (cards: Flashcard[]) => void
}

export default function AIGenerator({
  subject,
  onCardsGenerated,
}: AIGeneratorProps) {
  const [topic, setTopic] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setError('Please enter a topic')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/generate-cards', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          subject,
          topic,
          count: 5,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate cards')
      }

      const data = await response.json()
      onCardsGenerated(data.cards)
      setTopic('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 sticky top-8">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">✨</span>
        <h3 className="text-lg font-bold text-gray-800">AI Generator</h3>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Topic
          </label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., Photosynthesis, World War 2"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={loading}
          />
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading}
          className={`w-full py-2 rounded-lg font-semibold transition-all ${
            loading
              ? 'bg-gray-400 text-gray-600 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700'
          }`}
        >
          {loading ? '⏳ Generating...' : '🚀 Generate Cards'}
        </button>

        {error && (
          <div className="p-3 bg-red-100 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* Info Box */}
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-gray-700">
            <strong>💡 Tip:</strong> Enter a topic and AI will generate flashcards automatically for {subject}!
          </p>
        </div>

        {/* Sample Topics */}
        <div className="pt-4 border-t">
          <p className="text-xs font-semibold text-gray-600 mb-2">Sample Topics:</p>
          <div className="flex flex-wrap gap-2">
            {getSampleTopics(subject).map((t) => (
              <button
                key={t}
                onClick={() => setTopic(t)}
                className="text-xs px-2 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-all"
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function getSampleTopics(subject: string): string[] {
  const topics: Record<string, string[]> = {
    math: ['Algebra', 'Trigonometry', 'Calculus', 'Geometry'],
    science: ['Matter', 'Energy', 'Atoms', 'Molecules'],
    history: ['Renaissance', 'Industrial Revolution', 'Medieval Times'],
    english: ['Shakespeare', 'Grammar', 'Poetry', 'Novels'],
    biology: ['Cells', 'Evolution', 'Photosynthesis', 'DNA'],
    physics: ['Newton Laws', 'Waves', 'Electricity', 'Magnetism'],
    chemistry: ['Reactions', 'Elements', 'Bonds', 'Gases'],
  }
  return topics[subject] || []
}
