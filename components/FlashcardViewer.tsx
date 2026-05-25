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

interface FlashcardViewerProps {
  card: Flashcard
  onUpdate: (card: Flashcard) => void
  onNext: () => void
  onPrevious: () => void
}

export default function FlashcardViewer({
  card,
  onUpdate,
  onNext,
  onPrevious,
}: FlashcardViewerProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  // Spaced repetition algorithm (SM-2)
  const calculateNextReview = (quality: number, card: Flashcard) => {
    let newInterval = card.interval
    let newRepetitions = card.repetitions
    let newEaseFactor = card.easeFactor

    if (quality >= 3) {
      if (newRepetitions === 0) {
        newInterval = 1
      } else if (newRepetitions === 1) {
        newInterval = 3
      } else {
        newInterval = Math.round(newInterval * newEaseFactor)
      }
      newRepetitions += 1
    } else {
      newRepetitions = 0
      newInterval = 1
    }

    newEaseFactor = Math.max(
      1.3,
      newEaseFactor + 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)
    )

    const now = new Date()
    const nextReviewDate = new Date(now.getTime() + newInterval * 24 * 60 * 60 * 1000)

    return {
      ...card,
      easeFactor: newEaseFactor,
      interval: newInterval,
      repetitions: newRepetitions,
      lastReviewed: now,
      nextReview: nextReviewDate,
    }
  }

  const handleQuality = (qualityScore: number) => {
    const updatedCard = calculateNextReview(qualityScore, card)
    onUpdate(updatedCard)
    setIsFlipped(false)
    onNext()
  }

  return (
    <div className="bg-white rounded-lg shadow-2xl p-8">
      {/* Title */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {card.subject.toUpperCase()}
        </h2>
        <div className="h-1 w-16 bg-blue-500 rounded"></div>
      </div>

      {/* Flashcard */}
      <div
        className="relative h-96 mb-8 cursor-pointer perspective"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div
          className={`relative w-full h-full transition-all duration-500 transform ${
            isFlipped ? 'rotateY-180' : ''
          }`}
          style={{
            transformStyle: 'preserve-3d',
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          {/* Front */}
          <div
            className="absolute w-full h-full bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-xl p-8 flex items-center justify-center"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div className="text-center">
              <p className="text-white text-sm opacity-75 mb-4">QUESTION</p>
              <h3 className="text-3xl font-bold text-white">
                {card.question}
              </h3>
              <p className="text-white text-sm opacity-75 mt-8">
                Click to reveal answer
              </p>
            </div>
          </div>

          {/* Back */}
          <div
            className="absolute w-full h-full bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl shadow-xl p-8 flex items-center justify-center"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            <div className="text-center">
              <p className="text-white text-sm opacity-75 mb-4">ANSWER</p>
              <h3 className="text-3xl font-bold text-white">
                {card.answer}
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* Rating */}
      {isFlipped && (
        <div className="mb-8">
          <p className="text-gray-700 font-semibold mb-4">
            How well did you remember?
          </p>
          <div className="grid grid-cols-5 gap-3">
            {[
              { score: 1, label: '❌', color: 'bg-red-500', desc: 'Again' },
              { score: 2, label: '😞', color: 'bg-orange-500', desc: 'Hard' },
              { score: 3, label: '😐', color: 'bg-yellow-500', desc: 'OK' },
              { score: 4, label: '😊', color: 'bg-blue-500', desc: 'Good' },
              { score: 5, label: '🎉', color: 'bg-green-500', desc: 'Perfect' },
            ].map(({ score, label, color, desc }) => (
              <button
                key={score}
                onClick={() => handleQuality(score)}
                className={`${color} text-white font-bold py-3 px-4 rounded-lg hover:opacity-80 transition-all text-2xl`}
                title={desc}
              >
                <div className="text-3xl mb-1">{label}</div>
                <div className="text-xs">{desc}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-8 p-4 bg-gray-100 rounded-lg">
        <div className="text-center">
          <p className="text-gray-600 text-sm">Repetitions</p>
          <p className="text-2xl font-bold text-blue-600">{card.repetitions}</p>
        </div>
        <div className="text-center">
          <p className="text-gray-600 text-sm">Interval</p>
          <p className="text-2xl font-bold text-blue-600">{card.interval}d</p>
        </div>
        <div className="text-center">
          <p className="text-gray-600 text-sm">Ease Factor</p>
          <p className="text-2xl font-bold text-blue-600">
            {card.easeFactor.toFixed(1)}
          </p>
        </div>
        <div className="text-center">
          <p className="text-gray-600 text-sm">Difficulty</p>
          <p className="text-2xl font-bold text-blue-600">
            {card.difficulty.slice(0, 1).toUpperCase()}
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex gap-4">
        <button
          onClick={onPrevious}
          className="flex-1 bg-gray-500 text-white font-bold py-3 rounded-lg hover:bg-gray-600 transition-all"
        >
          ← Previous
        </button>
        <button
          onClick={() => setIsFlipped(!isFlipped)}
          className="flex-1 bg-blue-500 text-white font-bold py-3 rounded-lg hover:bg-blue-600 transition-all"
        >
          {isFlipped ? '📝 Question' : '✓ Answer'}
        </button>
        <button
          onClick={onNext}
          className="flex-1 bg-gray-500 text-white font-bold py-3 rounded-lg hover:bg-gray-600 transition-all"
        >
          Next →
        </button>
      </div>
    </div>
  )
}
