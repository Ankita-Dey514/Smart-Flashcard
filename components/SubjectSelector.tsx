'use client'

const SUBJECTS = ['math', 'science', 'history', 'english', 'geography', 'biology', 'physics', 'chemistry']

const SUBJECT_ICONS: Record<string, string> = {
  math: '🔢',
  science: '🧪',
  history: '📜',
  english: '📖',
  geography: '🌍',
  biology: '🧬',
  physics: '⚛️',
  chemistry: '🧫',
}

interface SubjectSelectorProps {
  selectedSubject: string
  onSelectSubject: (subject: string) => void
}

export default function SubjectSelector({
  selectedSubject,
  onSelectSubject,
}: SubjectSelectorProps) {
  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Select Subject</h2>
      <div className="flex flex-wrap gap-3">
        {SUBJECTS.map((subject) => (
          <button
            key={subject}
            onClick={() => onSelectSubject(subject)}
            className={`px-6 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 ${
              selectedSubject === subject
                ? 'bg-blue-600 text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
            }`}
          >
            <span className="mr-2">{SUBJECT_ICONS[subject]}</span>
            {subject.charAt(0).toUpperCase() + subject.slice(1)}
          </button>
        ))}
      </div>
    </div>
  )
}
