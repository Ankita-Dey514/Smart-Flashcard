# Smart Flashcard - AI-Powered Learning Application

A modern, interactive flashcard application built with **React**, **Next.js**, and **AI integration** for effective learning of school subjects. Features spaced repetition algorithm, AI-powered card generation, and progress tracking.

## 🎯 Features

- **📚 Interactive Flashcard Interface**
  - Flip animation with question/answer reveal
  - Beautiful card grid view
  - Subject-based organization

- **🤖 AI-Powered Card Generation**
  - Generate flashcards from topics using OpenAI
  - Automatic difficulty assessment
  - Multi-subject support (Math, Science, History, English, Biology, Physics, Chemistry, Geography)

- **📊 Spaced Repetition Algorithm (SM-2)**
  - Optimized learning intervals
  - Adaptive difficulty based on performance
  - Ease factor calculation
  - Progress tracking with repetition counts

- **🎓 Study Features**
  - Quality-based rating system (1-5 scale)
  - Next review date calculation
  - Study statistics (repetitions, intervals, ease factor)

- **📱 Responsive Design**
  - Mobile-first approach with Tailwind CSS
  - Works on desktop, tablet, and mobile
  - Dark mode ready

- **💾 Local Storage**
  - All flashcards saved locally
  - No authentication required to start
  - Data persists across sessions

## 🛠️ Tech Stack

- **Frontend**: React 18+ with TypeScript
- **Framework**: Next.js 14+ with App Router
- **Styling**: Tailwind CSS
- **Database**: SQLite (with Prisma ORM - for future use)
- **AI Integration**: OpenAI API
- **Validation**: Zod
- **HTTP Client**: Fetch API

## 📦 Installation

### Prerequisites
- Node.js 18.17+ 
- npm or yarn
- OpenAI API key (optional, for AI features)

### Setup Steps

1. **Clone the repository** (if using Git)
   ```bash
   git clone <repository-url>
   cd smart-flashcard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Then edit `.env.local` and add your OpenAI API key:
   ```
   OPENAI_API_KEY=your_api_key_here
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   - Navigate to [http://localhost:3000](http://localhost:3000)

## 🚀 Usage

### Creating Flashcards

1. Select a subject from the subject selector
2. Either:
   - **Manually create**: Use the form to add custom questions/answers
   - **AI Generate**: Enter a topic and click "Generate Cards"

### Studying

1. Click on a card to enter study mode
2. Review the question
3. Click the card to reveal the answer
4. Rate your performance (1-5):
   - 1: Again (didn't know)
   - 2: Hard (struggled)
   - 3: OK (uncertain)
   - 4: Good (knew it)
   - 5: Perfect (instant recall)

5. Algorithm automatically schedules next review

### Spaced Repetition Algorithm

The app uses the **SM-2 (SuperMemo-2)** algorithm:

- **Quality 0-2**: Card reviewed tomorrow (interval = 1)
- **Quality 3-5**: Card interval increases exponentially
- **Ease Factor**: Dynamically adjusts based on performance (min 1.3, max ∞)
- **Formula**: Next interval = Previous interval × Ease factor

## 📁 Project Structure

```
smart-flashcard/
├── app/
│   ├── api/
│   │   ├── generate-cards/    # AI card generation endpoint
│   │   └── route.ts           # API index
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Main page
│   └── globals.css            # Global styles
├── components/
│   ├── FlashcardGrid.tsx      # Card grid display
│   ├── FlashcardViewer.tsx    # Study mode viewer
│   ├── SubjectSelector.tsx    # Subject navigation
│   └── AIGenerator.tsx        # AI card generator
├── public/                    # Static assets
├── package.json               # Dependencies
├── next.config.ts             # Next.js config
├── tsconfig.json              # TypeScript config
├── tailwind.config.js         # Tailwind config
└── .env.example               # Environment template
```

## 🔑 Key Components

### FlashcardGrid
Displays all flashcards in a grid format with difficulty indicators and quick stats.

### FlashcardViewer
Main study interface with flip animation, quality rating system, and spaced repetition algorithm.

### SubjectSelector
Navigation between different school subjects with emoji indicators.

### AIGenerator
Interface to generate flashcards automatically using AI based on topics.

## 🤖 AI Integration (Optional)

To enable AI flashcard generation:

1. Get an [OpenAI API key](https://platform.openai.com/api-keys)
2. Add to `.env.local`:
   ```
   OPENAI_API_KEY=sk-...
   ```
3. Modify `/app/api/generate-cards/route.ts` to call OpenAI

### Sample Implementation:
```typescript
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

const response = await openai.chat.completions.create({
  model: 'gpt-4',
  messages: [{
    role: 'user',
    content: `Generate 5 flashcards for ${subject} about ${topic}`
  }]
})
```

## 🗄️ Database Setup (Future)

When ready to use Prisma:

```bash
npm install @prisma/client @prisma/cli
npx prisma init
```

Update schema in `prisma/schema.prisma` and migrate:
```bash
npx prisma migrate dev --name init
```

## 📊 Spaced Repetition Algorithm Details

### SM-2 Formula:

```
I(1) := 1
I(n) := I(n-1) * EF

EF' := EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
EF' := max(1.3, EF')

where:
- q = quality of response (0-5)
- EF = easiness factor
- I(n) = interval after n-th repetition
```

### Quality Scale:
- **0**: Complete blackout
- **1**: Incorrect response; easy to remember
- **2**: Incorrect response; serious difficulty
- **3**: Correct response; serious difficulty
- **4**: Correct response; some difficulty
- **5**: Perfect response; immediate recall

## 🎨 Customization

### Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: '#3b82f6',
  secondary: '#8b5cf6',
  // Add more colors...
}
```

### Subjects
Add to `components/SubjectSelector.tsx`:
```typescript
const SUBJECTS = ['math', 'science', 'your-subject', ...]
const SUBJECT_ICONS = {
  'your-subject': '🎯',
  // Add icons...
}
```

### Sample Topics
Update `components/AIGenerator.tsx`:
```typescript
const topics = {
  'your-subject': ['Topic 1', 'Topic 2', ...],
}
```

## 🧪 Testing

```bash
# Lint code
npm run lint

# Build
npm run build

# Start production
npm start
```

## 📈 Performance Tips

- **Optimize images**: Use WebP format for faster loading
- **Code splitting**: Next.js automatically code-splits
- **Caching**: Study cards are cached in localStorage
- **Lazy loading**: Components load on demand

## 🐛 Debugging

### Enable debug logging:
```typescript
// In components
const DEBUG = process.env.NODE_ENV === 'development'
if (DEBUG) console.log('...')
```

### Check localStorage:
```javascript
// In browser console
JSON.parse(localStorage.getItem('flashcards'))
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
vercel
```

### Docker
Create `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 📝 Future Enhancements

- [ ] User authentication
- [ ] Cloud sync across devices
- [ ] Collaborative study groups
- [ ] Statistics dashboard
- [ ] Custom flashcard templates
- [ ] Voice pronunciation
- [ ] Image support in cards
- [ ] Keyboard shortcuts
- [ ] Dark theme
- [ ] Export/Import cards
- [ ] Quiz mode

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT License - feel free to use in personal or commercial projects

## 💬 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check existing documentation
- Review the code comments

## 🙏 Acknowledgments

- Spaced Repetition Algorithm based on SM-2 by Piotr Wozniak
- UI inspiration from modern learning platforms
- Built with modern React and Next.js best practices

---

**Happy Learning!** 🎓✨

Made with ❤️ for students everywhere.
