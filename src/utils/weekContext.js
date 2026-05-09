// Generates fully specific, script-ready instructions for each task
// using the actual words, sounds, and goals from the current week.
// No generic examples. Every instruction uses THIS week's data.
import { weeks as allWeeks } from '../data/curriculum';

function real(words) {
  return (words || []).filter(w => !w.endsWith('*')).map(w => w.replace('*', ''));
}

function nonsense(words) {
  return (words || []).filter(w => w.endsWith('*')).map(w => w.replace('*', ''));
}

function getReviewWords(currentWeekNum, count) {
  const result = [];
  for (let w = currentWeekNum - 1; w >= 1 && result.length < count; w--) {
    const prev = allWeeks.find(wk => wk.week === w);
    if (!prev) continue;
    const prevReal = (prev.sampleWords || [])
      .filter(word => !word.endsWith('*') && word.length <= 8 && !word.includes(' '))
      .slice(0, 4);
    for (const word of prevReal) {
      if (!result.includes(word)) result.push(word);
      if (result.length >= count) break;
    }
  }
  return result;
}

// Break a simple word into its phonemes (rough — handles digraphs sh, ch, th, wh, ck, qu, igh, and common vowel teams)
function phonemes(word) {
  const w = word.toLowerCase();
  const result = [];
  let i = 0;
  while (i < w.length) {
    if (i + 2 < w.length && w.substring(i, i + 3) === 'igh') { result.push('igh'); i += 3; }
    else if (i + 1 < w.length && ['sh', 'ch', 'th', 'wh', 'ck', 'qu', 'ng', 'nk'].includes(w.substring(i, i + 2))) { result.push(w.substring(i, i + 2)); i += 2; }
    else if (i + 1 < w.length && ['ee', 'ea', 'ai', 'ay', 'oa', 'ow', 'ou', 'oi', 'oy', 'oo', 'aw', 'au', 'ew', 'ue', 'ar', 'or', 'er', 'ir', 'ur'].includes(w.substring(i, i + 2))) { result.push(w.substring(i, i + 2)); i += 2; }
    else { result.push(w[i]); i++; }
  }
  return result;
}

function soundsOf(word) {
  return phonemes(word).map(p => `/${p}/`).join(' - ');
}

export function getWeekContext(taskId, week, day) {
  if (!week) return '';

  const target = week.phonicsTarget || '';
  const words = week.sampleWords || [];
  const spelling = week.spellingList || [];
  const hearts = week.heartWords || [];
  const decodable = week.decodable || '';
  const hwt = week.hwtLetters || '';
  const srsd = week.srsdStage || '';
  const sentenceFocus = week.sentenceFocus || '';
  const r = real(words);
  const ns = nonsense(words);

  switch (taskId) {

    case 'pa-warmup': {
      const blendWords = r.slice(0, 6);
      const segWords = r.slice(2, 8);
      // For deletion: use words with 3+ phonemes, always generate specific scripts
      let delWords = r.filter(w => phonemes(w).length >= 3).slice(0, 5);
      if (delWords.length < 3) delWords = r.slice(0, 5); // fallback to any words
      // For substitution: pair words that differ by first sound
      const subPairs = [];
      for (let i = 0; i + 1 < r.length && subPairs.length < 4; i += 2) {
        if (phonemes(r[i])[0] !== phonemes(r[i + 1])[0]) subPairs.push([r[i], r[i + 1]]);
      }
      // If not enough natural pairs, make them by swapping first phoneme
      if (subPairs.length < 3 && r.length >= 2) {
        for (let i = 0; i < r.length - 1 && subPairs.length < 4; i++) {
          const p1 = phonemes(r[i]);
          const p2 = phonemes(r[i + 1]);
          if (p1[0] !== p2[0]) {
            subPairs.push([r[i], p2[0] + r[i].slice(p1[0].length)]);
          }
        }
      }
      const idWords = r.slice(0, 6);

      return `ACTIVITY 1 — BLENDING (90 sec):
You say the sounds slowly. He pushes them together and says the whole word.
${blendWords.map(w => `You say: "${soundsOf(w)}" → He blends and says: "${w}"`).join('\n')}

ACTIVITY 2 — SEGMENTATION (90 sec):
You say the whole word. He breaks it into sounds, tapping one finger per sound.
${segWords.map(w => `You say: "${w}" → He taps ${phonemes(w).length} fingers: ${soundsOf(w)}`).join('\n')}

ACTIVITY 3 — DELETION (90 sec):
You say a word. He says it again but LEAVES OUT one sound. Read each line exactly as written:
${delWords.map(w => {
        const p = phonemes(w);
        const remaining = p.slice(1).join('');
        return `You say: "Say '${w}.' Now say '${w}' without the /${p[0]}/ sound." → He figures out what's left: "${remaining}"`;
      }).join('\n')}
With tiles: he builds the word with the movable alphabet, removes the tile you named, reads what's left.

ACTIVITY 4 — SUBSTITUTION (90 sec):
You say a word. He swaps one sound for a different sound and says the new word. Read each line exactly:
${subPairs.map(([a, b]) => {
        const pa = phonemes(a);
        const pb = phonemes(b);
        return `You say: "Say '${a}.' Now change the /${pa[0]}/ sound to /${pb[0]}/." → He swaps in his head and says: "${b}"`;
      }).join('\n')}
With tiles: he builds "${subPairs[0]?.[0] || r[0]}" with the movable alphabet, swaps the first tile, reads the new word.

ACTIVITY 5 — FIRST/LAST SOUND (90 sec):
You say a word. He tells you the first or last sound he hears.
${idWords.map(w => {
        const p = phonemes(w);
        return `You ask: "What's the very first sound in '${w}'?" → /${p[0]}/    "What's the very last sound?" → /${p[p.length - 1]}/`;
      }).join('\n')}

Pick 2 of the 5 activities above (90 seconds each = 3 min total).`;
    }

    case 'phonogram-drill': {
      return `YOUR WORKING DECK SHOULD CONTAIN:
- This week's new card(s): make a card for "${target.substring(0, 40)}" if you haven't yet
- Cards from the past 2-3 weeks that are still wobbly
- 2-3 mastered cards for quick review
- Total: ~15-20 cards

${day === 'monday' ? `MONDAY — SPEED ROUND:
Start the timer. Flip through the whole deck — he says the sound + keyword for each card as fast as possible.
Write his time on the wall chart. Goal: beat last time.` : `FRIDAY — CARD RACE:
Spread all cards face-up on the table.
Call out a sound. He grabs the matching card.
He keeps cards he grabs correctly.
After all cards are grabbed, he reads back each one: sound + keyword + one word that uses it.`}`;
    }

    case 'auditory-drill': {
      const sounds = [];
      // Get unique first phonemes from this week's words
      const seen = new Set();
      for (const w of r.slice(0, 15)) {
        const p = phonemes(w);
        if (p[0] && !seen.has(p[0])) { seen.add(p[0]); sounds.push(p[0]); }
        if (sounds.length >= 10) break;
      }
      // Pad with more sounds if needed
      if (sounds.length < 10) {
        for (const w of r) {
          const p = phonemes(w);
          for (const s of p) {
            if (!seen.has(s)) { seen.add(s); sounds.push(s); }
            if (sounds.length >= 10) break;
          }
          if (sounds.length >= 10) break;
        }
      }

      return `${day === 'monday' ? 'MONDAY — WHITEBOARD WRITE:' : 'FRIDAY — SAND TRAY WRITE:'}
Say each sound below. He writes the letter(s) on the ${day === 'monday' ? 'whiteboard' : 'sand tray'}.

${sounds.map((s, i) => `${i + 1}. "Write the letter(s) that say /${s}/." → He writes: ${s}`).join('\n')}

Go through all 10. If he gets one wrong, say "That letter says /${s}/. I need the one that says /___/." Give him a moment, then tell him if needed. Note it for tomorrow.`;
    }

    case 'blending-drill': {
      const blendList = [...r.slice(0, 6), ...ns.slice(0, 2)];
      return `${day === 'monday' ? `MONDAY — WORD CHAINS:
Build "${r[0] || 'cat'}" with the movable alphabet. He reads it.
Then change one letter at a time — he reads each new word:
${r.slice(0, 7).map((w, i) => `${i + 1}. ${w}`).join('\n')}
Each correct read = 1 point on a tally. Do 6-8 words.` : `FRIDAY — REAL OR NONSENSE:
Write these words on the whiteboard. He reads each one, then says "real" or "nonsense":
${blendList.map((w, i) => `${i + 1}. ${w} ${ns.includes(w) || words.find(x => x === w + '*') ? '(nonsense)' : '(real)'}`).join('\n')}
Then he writes one word for YOU to read and judge.`}`;
    }

    case 'new-concept': {
      const teachWords = r.slice(0, 5);
      const practiceWords = r.slice(5, 10);
      const indepWords = r.slice(3, 8);
      return `${day === 'monday' ? `MONDAY — TEACH NEW CONCEPT:

I DO (2 min) — You teach, he watches:
Say: "This week we're learning about ${target.split('.')[0]}."
Build these words with the movable alphabet and read each one:
${teachWords.map(w => `  "${w}" — point to the target pattern, say the sounds: ${soundsOf(w)}`).join('\n')}

WE DO (3 min) — Together:
Say: "Let's try some together."
${practiceWords.length > 0 ? practiceWords.map(w => `  "Build '${w}' with your letters." → Guide him through it.`).join('\n') : teachWords.map(w => `  "Build '${w}' with your letters." → Guide him through it.`).join('\n')}

YOU DO (3 min) — He does it alone, you watch:
${indepWords.map(w => {
        const p = phonemes(w);
        const targetSound = p.find(s => s.length > 1) || p[0];
        return `  "Now build '${w}' on your own." → When done: "You got the /${targetSound}/ sound!"`;
      }).join('\n')}

For each word: build with alphabet → say sounds aloud → write in sand → write on paper.` : `FRIDAY — REVIEW (not new teaching):

Skip the explanation. Go straight to practice.
WE DO (2 min): Build these together:
${teachWords.slice(0, 3).map(w => `  "${w}" — ${soundsOf(w)}`).join('\n')}
YOU DO (6 min): He builds and reads independently:
${r.slice(0, 8).map(w => `  "${w}"`).join('\n')}
${(() => { const rev = getReviewWords(week.week, 4); return rev.length > 0 ? `Also review these from previous weeks:\n${rev.map(w => `  "${w}"`).join('\n')}` : ''; })()}`}`;
    }

    case 'word-reading': {
      const listWords = [...r.slice(0, 14), ...ns.slice(0, 2)];
      return `${day === 'monday' ? `MONDAY — READING BINGO:
Make a 4x4 grid with these 16 words (write them in the squares before the session):
${listWords.slice(0, 16).map((w, i) => `${i + 1}. ${w}`).join('  ')}
${hearts.length > 0 ? `Include heart words if already mapped: ${hearts.join(', ')}` : ''}
He reads each word and marks an X. Four in a row = bingo!` : `FRIDAY — WORD HUNT:
Before the session, write these words on index cards and hide them around the room:
${r.slice(0, 10).map((w, i) => `${i + 1}. ${w}`).join('  ')}
He finds each card, reads it to you, and brings it to the table.`}`;
    }

    case 'movement-break':
      return '';

    case 'spelling-dictation': {
      const dictWords = r.filter(w => spelling.includes(w) || true).slice(0, 4);
      return `${day === 'monday' ? `MONDAY — STRETCH AND TAP:` : `FRIDAY — SPELLING BOGGLE:`}
Use these words:
${dictWords.map((w, i) => {
        const p = phonemes(w);
        return `${i + 1}. "${w}"
   You say: "The word is '${w}.'"
   He repeats: "${w}."
   He taps ${p.length} sounds: ${p.map(s => `/${s}/`).join(' - ')}
   He writes, saying each sound: ${p.map(s => `"/${s}/" (writes ${s})`).join(', then ')}
   He reads back: "${w}!"`;
      }).join('\n\n')}
${day === 'friday' ? `\nFor Spelling Boggle: he builds each word with the movable alphabet first. Then you scramble the tiles. He writes from memory.` : ''}`;
    }

    case 'decodable-reading': {
      return `DECODABLE TEXT: ${decodable}

${day === 'monday' ? `MONDAY — READING THEATER:
1. He reads the text aloud (cold read — first time).
2. You follow along, noting errors on your copy.
3. After the first read, he picks a voice for a second pass: robot voice, whisper voice, dramatic voice, or monster voice.
4. He reads it again in that voice (repeated reading disguised as play).
5. Quick question: "What happened in the story?" or "Tell me one thing you learned."` : `FRIDAY — WCPM CHALLENGE:
1. He reads the SAME decodable from Monday again (third+ read this week — should be smooth).
2. Set a timer for 60 seconds. He reads aloud.
3. Count words read correctly. Subtract errors. Write WCPM on the wall chart.
4. Show him the line: "Look — you went up from last week!"
5. Then a brief cold read of one NEW short text.`}

If he gets stuck on a word: wait 3 seconds → point to the tricky part → if still stuck, tell him the word and move on.
If confidence is low: try Mumble Reading — he reads softly to a stuffed animal instead of to you.`;
    }

    case 'comprehension': {
      return `AFTER THE DECODABLE:
${decodable.includes('None') ? 'No decodable this week — skip or use a familiar book.' : `Ask about what he just read from the decodable (${decodable.substring(0, 80)}).`}

Say ONE of these:
- "Tell me what happened in the story." (for fiction)
- "Tell me 2 things you learned." (for informational)

VOCABULARY — after the reading, teach one word from the passage:
1. Pick a word he read that he might not know the meaning of (a useful word that shows up in many contexts).
2. Give a kid-friendly definition: "[Word] means ___."
3. Give an example: "A ___ would ___."
4. Give a non-example: "A ___ would NOT ___."
5. Write the word on a sticky note and add it to the vocabulary wall.`;
    }

    case 'handwriting': {
      return `LETTERS: ${hwt}

${day === 'monday' ? `MONDAY — WET-DRY-TRY:
1. YOU write the letter large on the whiteboard as a model.
2. WET: He traces your letter with a wet finger. He sees the wet shape.
3. DRY: He traces over the wet shape with a dry paper towel. It fades — he's tracing from memory.
4. TRY: Erase the board. He writes the letter with a dry-erase marker.
Do this 2-3 times per letter. Then 1-2 lines on double-line paper.` : day === 'friday' ? `FRIDAY — AIR LETTERS CHARADES:
1. You write a letter in the air with your finger. He guesses which letter.
2. Switch — he writes one in the air for you to guess.
3. Do 4-5 letters each.
4. Then 1-2 lines of the target letter on paper or in the sand kit.` : day === 'tuesday' ? `TUESDAY — BUILD IT THEN WRITE IT:
1. He forms the letter with play-dough, pipe cleaners, or Wikki Stix.
2. He says the letter name + sound while shaping it.
3. Then 1 line of the letter on double-line paper.` : `THURSDAY — LETTER DETECTIVE:
1. He writes the letter 3 times on paper.
2. He picks his BEST one and tells you why it's the best. He's the judge.
3. Then 1 more line of practice.`}

Posture check: "Feet flat, bottom back, paper tilted, pencil ready."
Stop at 4 minutes even if it's not perfect.`;
    }

    case 'spelling-wrap': {
      return `FINAL SPELLING EXPERIMENT:
Words: ${spelling.length > 0 ? spelling.join(', ') : 'None this week.'}

${spelling.length > 0 ? `Dictate each word. He writes using the full sequence:
${spelling.map((w, i) => {
        const p = phonemes(w);
        return `${i + 1}. "${w}" — sounds: ${p.map(s => `/${s}/`).join(' - ')}`;
      }).join('\n')}

Compare to Tuesday's first experiment. Write the score on the wall chart.` : ''}

${hearts.length > 0 ? `HEART WORDS TO PRACTICE:
${hearts.map(w => {
        const p = phonemes(w);
        return `"${w}" — sounds: ${p.map(s => `/${s}/`).join(' - ')} — mark a heart over the tricky part`;
      }).join('\n')}
He writes each heart word 3 times, saying each sound as he writes.` : 'No new heart words this week.'}`;
    }

    // === WRITING DAY TASKS ===

    case 'phonogram-auditory': {
      const sounds = [];
      const seen = new Set();
      for (const w of r.slice(0, 12)) {
        for (const s of phonemes(w)) {
          if (!seen.has(s)) { seen.add(s); sounds.push(s); }
          if (sounds.length >= 8) break;
        }
        if (sounds.length >= 8) break;
      }

      return `${day === 'tuesday' ? `TUESDAY — PILE SORT (90 sec):
Flip through the phonogram deck. He sorts each card:
- "GOT IT" pile: he says the sound in under 1 second, no hesitation
- "NOT YET" pile: any hesitation or wrong answer
He decides which pile — he's in charge. The "not yet" pile becomes Thursday's focus deck.` : `THURSDAY — BEAT THE PARENT (90 sec):
Spread all phonogram cards face-up on the table.
Call a sound — you BOTH race to grab the right card.
Whoever grabs it first keeps it. Let him win often.`}

AUDITORY DRILL (90 sec):
Say each sound. He writes the letter(s) on the whiteboard:
${sounds.map((s, i) => `${i + 1}. "/${s}/" → ${s}`).join('\n')}`;
    }

    case 'word-reading-blending': {
      return `${day === 'tuesday' ? `TUESDAY — ROLL-A-WORD:
Before the session, make 2 paper dice (or write on cube faces):
Die 1 (onsets): ${r.slice(0, 6).map(w => phonemes(w)[0]).filter((v, i, a) => a.indexOf(v) === i).slice(0, 6).join(', ')}
Die 2 (rimes): ${r.slice(0, 6).map(w => { const p = phonemes(w); return p.slice(1).join(''); }).filter((v, i, a) => a.indexOf(v) === i).slice(0, 6).map(r => '-' + r).join(', ')}
He rolls both dice, blends the onset + rime, reads the result.
Real word = tally point. Nonsense = silly bonus point.
Do 12-15 rolls.` : `THURSDAY — SENTENCE SURGEON:
Before the session, write 2-3 short sentences using this week's words on paper strips. Cut each sentence into individual words.
Example sentences using this week's words:
${r.length >= 3 ? `1. "The ${r[0]} is on the ${r[2]}."` : ''}
${r.length >= 5 ? `2. "I can see a ${r[1]} and a ${r[4]}."` : ''}
Mix up the word strips. He puts them back in order and reads aloud.`}`;
    }

    case 'practice-step': {
      const practiceWords = r.slice(0, 6);
      return `${day === 'tuesday' ? `TUESDAY — MOVABLE ALPHABET + PAPER:
Continue Monday's concept with more hands-on practice.
Build each word with the movable alphabet. He reads it. Then he writes it on paper.
Words to practice:
${practiceWords.map(w => `  "${w}" — ${soundsOf(w)}`).join('\n')}
You guide: "Which letters make the /${phonemes(practiceWords[0] || 'cat')[0]}/ sound? Good. Now what comes next?"` : `THURSDAY — SAND KIT + WHITEBOARD:
Cumulative review — this week's target + previous patterns.
This week's words (sand kit):
${practiceWords.slice(0, 3).map(w => `  "${w}" — he writes in sand saying each sound`).join('\n')}
Review words from previous weeks (whiteboard):
${getReviewWords(week.week, 4).map(w => `  "${w}" — ${soundsOf(w)}`).join('\n')}`}`;
    }

    case 'decodable-reading': {  // writing day version has same id
      return `DECODABLE: ${decodable}

${day === 'tuesday' ? `TUESDAY — YOU READ / I READ:
Take turns reading the decodable by sentence or paragraph.
You read one sentence with good expression. He reads the next.
He's not alone with the hard text — you're sharing the load.
After reading, quick discussion: "What happened?" or "What was interesting?"` : `THURSDAY — ECHO READING:
You read one sentence with full expression and rhythm.
He reads the same sentence back, matching your phrasing.
Go through the whole passage this way.
This builds fluency and prosody — especially helpful for CAS.
Don't push for speed. Push for smooth, natural rhythm.`}`;
    }

    case 'spelling-pattern': {
      return `SPELLING WORDS: ${spelling.join(', ')}

${day === 'tuesday' ? `TUESDAY — INTRODUCE PATTERN + FIRST EXPERIMENT:

1. INTRODUCE (2 min):
Say: "This week's pattern is ${target.split('.')[0]}."
Build these with the movable alphabet — he reads each:
${r.slice(0, 5).map(w => `  "${w}" — ${soundsOf(w)}`).join('\n')}
Ask: "What do these words have in common?"

2. MYSTERY WORD GAME:
Give clues — he guesses and writes:
${spelling.slice(0, 3).map(w => `  "It has ${phonemes(w).length} sounds and it means [give a clue]" → "${w}"`).join('\n')}

3. FIRST SPELLING EXPERIMENT (2 min):
Say: "Let's experiment — I'll say each word, you try writing it."
${spelling.map((w, i) => `  ${i + 1}. "${w}" — ${soundsOf(w)}`).join('\n')}
Note which ones he gets. These results guide the week's practice.` : `THURSDAY — TIC-TAC-TOE + SECOND EXPERIMENT:

1. SPELLING TIC-TAC-TOE:
Draw a 3x3 grid. Write these words in the squares:
${spelling.slice(0, 5).map(w => `  "${w}"`).join(', ')} (repeat some to fill 9 squares)
To claim a square: he spells the word aloud correctly AND writes it. You play too.

2. SECOND SPELLING EXPERIMENT:
Say: "Let's see which words your brain grabbed since Tuesday!"
${spelling.map((w, i) => `  ${i + 1}. "${w}" — ${soundsOf(w)}`).join('\n')}
Score together. Write the result on the wall chart.
Compare to Tuesday: "You went from ___ to ___!"`}`;
    }

    case 'sentence-warmup': {
      return `SENTENCE FOCUS:
${sentenceFocus}

${day === 'tuesday' ? `TUESDAY — BECAUSE / BUT / SO:
Use a starter with this week's words:
${r.length >= 1 ? `"${r[0]} is ___..."
  "...because ___." (reason)
  "...but ___." (contrast)
  "...so ___." (result)` : '"I like ___ because... / but... / so..."'}

${r.length >= 3 ? `Another starter: "${r[2]} can ___..."
  because / but / so` : ''}
Do 1-2 starters. He completes all three conjunctions for each.` : `THURSDAY — ROTATE FROM THIS MENU (pick one):
1. Sentence vs. Fragment: Say 6 phrases using this week's words. He gives thumbs up (sentence) or down (fragment).
   ${r.length >= 2 ? `"The ${r[0]} ran." (up) / "${r[1]} fast." (down) / "On the ${r[0]}." (down)` : ''}
2. Sentence Expansion: "${r.length >= 1 ? `The ${r[0]} sat.` : 'The cat sat.'}" → He adds where/when/why.
3. Sentence Combining: "${r.length >= 2 ? `"The ${r[0]} was big. The ${r[0]} was red." → "The big red ${r[0]}."` : ''}"
4. Roll-a-Sentence: dice with subjects/verbs/objects for silly results.`}`;
    }

    case 'composition': {
      return `WRITING:
Strategy: ${srsd || 'Continue current strategy.'}
${week.writingFocus || ''}

${day === 'tuesday' ? `TUESDAY — PLAN DAY (Speed POW):
1. Say: "P — Pick your idea. What do you want to write about?"
2. Draw the graphic organizer on paper:
${srsd.includes('WWW') ? `   WWW boxes: Who / When / Where / What do they want / What happens / How does it end / How do they feel` : srsd.includes('TREE') ? `   TREE boxes: Topic sentence / Reason 1 / Reason 2 / Reason 3 / Explain each / Ending` : srsd.includes('TIDE') ? `   TIDE boxes: Topic / Important details / Details / End` : `   Use the current strategy's organizer.`}
3. Go through each box. He tells you the answer. YOU WRITE his answers.
4. Start the draft: he speaks a sentence for each box. You scribe word-for-word.
5. Stop on time. It doesn't need to finish today.` : `THURSDAY — DRAFT + REVIEW DAY (Author Chair):
1. Pull out Tuesday's work. Read it back to him.
2. Continue where you left off. He speaks, you scribe.
3. When done (or at 10 min), review:
   - One specific positive: "I loved how you said ___."
   - One revision idea: "Could we add more about ___?"
   - Make that one change together.
4. AUTHOR CHAIR: He sits in a "special chair" and reads the piece aloud. You applaud.
5. Self-monitoring: he counts sentences / reasons / story parts. Colors in the wall graph.
6. If piece is finished, save it to the portfolio.`}`;
    }

    case 'friday-probe': {
      return `FRIDAY PROBE:
Pattern: ${target}

1. Print or write a list of words using this week's pattern (or use a DIBELS probe sheet).
   Words to use: ${r.slice(0, 8).join(', ')}${ns.length > 0 ? ', ' + ns.join(', ') : ''}
2. Say: "Read as many as you can in 1 minute. Skip any you don't know."
3. Start timer. He reads aloud for 60 seconds.
4. Count correct reads. Subtract errors. That's the score.
5. Write the score on the wall chart. Show him the line going up.`;
    }

    default:
      return '';
  }
}
