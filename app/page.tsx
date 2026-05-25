'use client'

import { useState, useEffect } from 'react'
import FlashcardGrid from '@/components/FlashcardGrid'
import FlashcardViewer from '@/components/FlashcardViewer'
import SubjectSelector from '@/components/SubjectSelector'
import AIGenerator from '@/components/AIGenerator'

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

export default function Home() {
  const [flashcards, setFlashcards] = useState<Flashcard[]>([])
  const [selectedSubject, setSelectedSubject] = useState<string>('math')
  const [viewMode, setViewMode] = useState<'grid' | 'study'>('grid')
  const [selectedCard, setSelectedCard] = useState<Flashcard | null>(null)

  // Load flashcards from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('flashcards')
    if (stored) {
      setFlashcards(JSON.parse(stored))
    }
  }, [])

  // Save flashcards to localStorage
  useEffect(() => {
    localStorage.setItem('flashcards', JSON.stringify(flashcards))
  }, [flashcards])

  // For future manual card creation feature
  // const handleAddCard = (card: Omit<Flashcard, 'id' | 'easeFactor' | 'interval' | 'repetitions'>) => {
  //   const newCard: Flashcard = {
  //     ...card,
  //     id: Date.now().toString(),
  //     easeFactor: 2.5,
  //     interval: 1,
  //     repetitions: 0,
  //   }
  //   setFlashcards([...flashcards, newCard])
  // }

  const handleUpdateCard = (updatedCard: Flashcard) => {
    setFlashcards(
      flashcards.map((card) => (card.id === updatedCard.id ? updatedCard : card))
    )
  }

  const handleDeleteCard = (id: string) => {
    setFlashcards(flashcards.filter((card) => card.id !== id))
  }

  const handleAddAICards = (newCards: Flashcard[]) => {
    setFlashcards([...flashcards, ...newCards])
  }

  const subjectCards = flashcards.filter((card) => card.subject === selectedSubject)

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
            Smart Flashcard
          </h1>
          <p className="text-gray-600 text-lg">
            AI-powered learning for school subjects
          </p>
        </div>

        {/* Navigation */}
        <div className="flex flex-wrap gap-4 mb-8 justify-center">
          <button
            onClick={() => setViewMode('grid')}
            className={`px-6 py-2 rounded-lg font-semibold transition-all ${
              viewMode === 'grid'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            📚 My Cards
          </button>
          <button
            onClick={() => setViewMode('study')}
            className={`px-6 py-2 rounded-lg font-semibold transition-all ${
              viewMode === 'study'
                ? 'bg-green-600 text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            🎓 Study
          </button>
        </div>

        {/* Subject Selector */}
        <SubjectSelector
          selectedSubject={selectedSubject}
          onSelectSubject={setSelectedSubject}
        />

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {viewMode === 'grid' ? (
            <>
              {/* Left: Card Grid */}
              <div className="lg:col-span-2">
                <FlashcardGrid
                  cards={subjectCards}
                  onSelectCard={(card) => {
                    setSelectedCard(card)
                    setViewMode('study')
                  }}
                  onDeleteCard={handleDeleteCard}
                />
              </div>

              {/* Right: AI Generator */}
              <div>
                <AIGenerator
                  subject={selectedSubject}
                  onCardsGenerated={handleAddAICards}
                />
              </div>
            </>
          ) : selectedCard ? (
            <>
              {/* Study Mode */}
              <div className="lg:col-span-2">
                <FlashcardViewer
                  card={selectedCard}
                  onUpdate={handleUpdateCard}
                  onNext={() => {
                    const currentIndex = subjectCards.findIndex(
                      (c) => c.id === selectedCard.id
                    )
                    if (currentIndex < subjectCards.length - 1) {
                      setSelectedCard(subjectCards[currentIndex + 1])
                    }
                  }}
                  onPrevious={() => {
                    const currentIndex = subjectCards.findIndex(
                      (c) => c.id === selectedCard.id
                    )
                    if (currentIndex > 0) {
                      setSelectedCard(subjectCards[currentIndex - 1])
                    }
                  }}
                />
              </div>

              {/* Right: Card List */}
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-lg font-bold mb-4">Cards in {selectedSubject}</h3>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {subjectCards.map((card) => (
                    <button
                      key={card.id}
                      onClick={() => setSelectedCard(card)}
                      className={`w-full text-left p-3 rounded-lg transition-all ${
                        card.id === selectedCard.id
                          ? 'bg-blue-100 border-2 border-blue-500'
                          : 'bg-gray-100 hover:bg-gray-200'
                      }`}
                    >
                      <p className="font-semibold text-sm line-clamp-2">
                        {card.question}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </main>
  )
}
