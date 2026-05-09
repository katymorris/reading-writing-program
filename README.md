# Home Reading & Writing Program

A teacher-facing web app for running a structured literacy intervention at home. I built this for my 7-year-old son who has dyslexia, childhood apraxia of speech (CAS), and ADHD. He needs consistent, evidence-based reading and writing practice over the summer and into the fall — but I'm not a teacher, so I needed something that tells me exactly what to do, step by step, every single day.

## What This Is

This is a 48-week structured literacy program based on Orton-Gillingham principles, delivered in 45-minute sessions, 4 days a week. The app walks you through every session with:

- **Week-by-week curriculum** covering phonics, spelling, handwriting, sentence work, and composition
- **Day-by-day task lists** with specific games that rotate so it never feels like the same drill twice
- **Detailed "How To Do This" instructions** on every task — written for a parent, not a teacher. Every instruction uses the actual words and sounds for that specific week. No jargon without explanation.
- **Materials prep lists** that tell you exactly what to write on what card, what words go in each bingo square, what to hide around the room
- **Assessment tracking** with score fields for DIBELS, CORE Phonics, PAST, and writing probes at built-in checkpoint weeks
- **Session notes** for recording what worked, what didn't, behavioral observations
- **Progress data** tracking (WCPM, spelling scores, writing output) over time
- **Dark mode and text size controls** for late-night lesson prep

The curriculum was revised after a CORE Phonics Survey showed my son had already mastered short vowels and blends but had gaps in digraphs (especially with unfamiliar words) and hadn't been taught r-controlled vowels yet. Phase 1 was compressed from 12 weeks to 6, and the whole sequence was adjusted to start where he actually is rather than where a generic program would begin.

## How to Run It

You need [Node.js](https://nodejs.org/) installed (v18 or higher).

```bash
# Clone the repo
git clone https://github.com/katymorris/reading-writing-program.git
cd reading-writing-program

# Install dependencies
npm install

# Start both the backend server and frontend
npm run dev
```

This starts:
- The Express backend on `http://localhost:3001` (saves your data to `data/reading-program-data.json`)
- The Vite frontend on `http://localhost:5173` (open this in your browser)

You can also run them separately:
```bash
npm run server   # just the backend
npm run client   # just the frontend
```

Your data (notes, task completion, progress scores, day plan edits) saves automatically to a local JSON file at `data/reading-program-data.json`. You can back this up by copying the file. You can also export to CSV from the Data button in the app header.

## How to Change the Curriculum

All curriculum content lives in JavaScript files in `src/data/`. You don't need to know React to edit the curriculum — it's just arrays of objects with plain text.

### Changing a week's content

Open `src/data/curriculum.js`. Each week looks like this:

```js
{
  week: 2,
  phase: 1,
  title: 'Digraphs sh and ch (with pseudoword emphasis)',
  phonicsTarget: 'Consonant digraphs sh and ch...',
  sampleWords: ['ship', 'shop', 'shut', 'shed', 'shom*', 'shig*'],  // * = nonsense word
  spellingList: ['ship', 'fish', 'chop', 'chin', 'much'],
  heartWords: ['said', 'of'],
  decodable: 'UFLI Toolbox sh and ch passages.',
  sentenceFocus: 'Sentence vs. fragment...',
  writingFocus: 'POW memorized. SRSD Stage 1...',
  srsdStage: 'POW + WWW Stage 1 (Develop Background)',
  hwtLetters: 'Capitals Group 1: F, E, D, P, B, R, N, M (continued)',
  masterByFriday: 'Sh and ch read fluently...',
  notes: 'Aim for 40% pseudowords in blending drill this week.',
  isAssessmentWeek: false,  // set to true for assessment checkpoint weeks
}
```

Edit any field. The app will pick up the changes immediately when you refresh.

### Changing the daily task instructions

Open `src/data/dayTemplates.js`. Each task has a `label`, `duration`, and `description` with the full how-to instructions. Edit the description text to change what shows up when you click "How To Do This."

### Changing the phases

The four phases and their week ranges are defined at the top of `src/data/curriculum.js`:

```js
export const phases = [
  { id: 1, name: 'Phase 1: Summer Foundation Patch', weeks: [1, 6], description: '...' },
  { id: 2, name: 'Phase 2: Late Summer / Early Fall', weeks: [7, 22], description: '...' },
  // etc.
];
```

### Changing assessment checkpoints

Open `src/data/assessments.js`. Each assessment week has a list of assessments with score fields. Add or remove assessments, change which weeks are checkpoints.

### Changing the game rotation

The day-specific games (Monday vs Friday, Tuesday vs Thursday) are embedded in the task descriptions in `src/data/dayTemplates.js`. Each task description has sections labeled `MONDAY —` and `FRIDAY —` (or `TUESDAY —` / `THURSDAY —`). The app automatically shows only the relevant day's game.

### Adding or removing weeks

Add a new object to the `weeks` array in `src/data/curriculum.js` with all the required fields. Update the phase `weeks` ranges if needed. The sidebar, materials, and week-specific scripts will generate automatically from the data.

## Project Structure

```
src/
  data/
    curriculum.js       # 48-week scope and sequence (the main content)
    dayTemplates.js     # Task templates with detailed instructions
    assessments.js      # Assessment checklists for checkpoint weeks
  components/           # React UI components
  hooks/                # Data persistence (API calls to backend)
  utils/
    weekContext.js      # Generates week-specific scripts from curriculum data
    materials.js        # Generates materials prep lists
    csv.js              # CSV export/import
server.js               # Express backend (reads/writes JSON file)
data/
  reading-program-data.json  # Your saved data (gitignored)
```

## What This Is Built On

The curriculum is based on the same research as Orton-Gillingham, All About Reading, and Barton — but written from scratch so it can be run with materials we already have at home (movable alphabet, sand tray, flashcards, paper). The writing component uses SRSD (Self-Regulated Strategy Development) by Graham & Harris, and the sentence-level work comes from Hochman's Writing Revolution approach. No curriculum purchases required.
