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

interface FlashcardGridProps {
  cards: Flashcard[]
  onSelectCard: (card: Flashcard) => void
  onDeleteCard: (id: string) => void
}

export default function FlashcardGrid({
  cards,
  onSelectCard,
  onDeleteCard,
}: FlashcardGridProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-100 text-green-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'hard':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (cards.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-12 text-center">
        <p className="text-gray-500 text-lg">
          No flashcards yet. Create one or use AI to generate cards!
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {cards.map((card) => (
        <div
          key={card.id}
          onMouseEnter={() => setHoveredId(card.id)}
          onMouseLeave={() => setHoveredId(null)}
          className="relative bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:scale-105 cursor-pointer"
          onClick={() => onSelectCard(card)}
        >
          {/* Card Content */}
          <div className="p-6 min-h-48 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getDifficultyColor(card.difficulty)}`}>
                  {card.difficulty}
                </span>
                <span className="text-gray-500 text-sm">
                  #{card.id.slice(0, 6)}
                </span>
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-4 line-clamp-3">
                {card.question}
              </h3>
              <p className="text-gray-600 line-clamp-2">
                {card.answer}
              </p>
            </div>

            {/* Stats */}
            <div className="flex gap-4 text-sm text-gray-500 mt-4 pt-4 border-t">
              <div>📊 Rep: {card.repetitions}</div>
              <div>⏱️ Interval: {card.interval}d</div>
            </div>
          </div>

          {/* Delete Button */}
          {hoveredId === card.id && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                if (confirm('Delete this card?')) {
                  onDeleteCard(card.id)
                }
              }}
              className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-all"
            >
              ✕
            </button>
          )}
        </div>
      ))}
    </div>
  )
}
