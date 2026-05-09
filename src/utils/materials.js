// Generate context-aware, fully specific materials lists for each week and day
import { weeks as allWeeks } from '../data/curriculum';

// Get real words from the previous 2-3 weeks for review
function getReviewWords(currentWeekNum, count) {
  const result = [];
  for (let w = currentWeekNum - 1; w >= 1 && result.length < count; w--) {
    const prev = allWeeks.find(wk => wk.week === w);
    if (!prev) continue;
    const prevReal = (prev.sampleWords || [])
      .filter(word => !word.endsWith('*') && word.length <= 8 && !word.includes(' '))
      .slice(0, 5);
    for (const word of prevReal) {
      if (!result.includes(word)) result.push(word);
      if (result.length >= count) break;
    }
  }
  return result;
}

function real(words) {
  return (words || []).filter(w => !w.endsWith('*')).map(w => w.replace('*', ''));
}

function nonsense(words) {
  return (words || []).filter(w => w.endsWith('*')).map(w => w.replace('*', ''));
}

// Extract the key phonogram patterns from a phonics target string
function getNewPhonograms(week) {
  const target = (week.phonicsTarget || '').toLowerCase();
  const title = (week.title || '').toLowerCase();
  const results = [];

  // Check for specific patterns in title/target
  const patterns = [
    { match: /\bsh\b|digraph.?sh/, front: 'sh', back: 'sh — /sh/ as in ship', keyword: 'ship' },
    { match: /\bch\b|digraph.?ch/, front: 'ch', back: 'ch — /ch/ as in chop', keyword: 'chop' },
    { match: /\bth\b|digraph.?th/, front: 'th', back: 'th — /th/ as in thin', keyword: 'thin' },
    { match: /\bwh\b|digraph.?wh/, front: 'wh', back: 'wh — /w/ as in when', keyword: 'when' },
    { match: /\bck\b/, front: 'ck', back: 'ck — /k/ as in back (after short vowel)', keyword: 'back' },
    { match: /\btch\b|-tch|trigraph/, front: '-tch', back: '-tch — /ch/ as in match (after short vowel)', keyword: 'match' },
    { match: /\bqu\b/, front: 'qu', back: 'qu — /kw/ as in quick', keyword: 'quick' },
    { match: /a_e|magic.?e.*a/, front: 'a_e', back: 'a_e — /ā/ as in cake (silent e makes a say its name)', keyword: 'cake' },
    { match: /i_e/, front: 'i_e', back: 'i_e — /ī/ as in bike', keyword: 'bike' },
    { match: /o_e/, front: 'o_e', back: 'o_e — /ō/ as in home', keyword: 'home' },
    { match: /u_e/, front: 'u_e', back: 'u_e — /ū/ as in cube', keyword: 'cube' },
    { match: /\bai\b/, front: 'ai', back: 'ai — /ā/ as in rain (in the middle)', keyword: 'rain' },
    { match: /\bay\b/, front: 'ay', back: 'ay — /ā/ as in day (at the end)', keyword: 'day' },
    { match: /\bee\b/, front: 'ee', back: 'ee — /ē/ as in tree', keyword: 'tree' },
    { match: /\bea\b/, front: 'ea', back: 'ea — /ē/ as in eat', keyword: 'eat' },
    { match: /\boa\b/, front: 'oa', back: 'oa — /ō/ as in boat', keyword: 'boat' },
    { match: /vowel team.*ow|ow.*long o|long.?o.*ow/, front: 'ow (long o)', back: 'ow — /ō/ as in snow', keyword: 'snow' },
    { match: /diphthong.*ow|ow.*\/ow\/|ow.*cow/, front: 'ow (ow)', back: 'ow — /ow/ as in cow', keyword: 'cow' },
    { match: /diphthong.*ou|\bou\b.*cloud|ou.*\/ow\//, front: 'ou', back: 'ou — /ow/ as in cloud', keyword: 'cloud' },
    { match: /diphthong.*oi|\boi\b.*coin|oi.*\/oy\//, front: 'oi', back: 'oi — /oy/ as in coin (in the middle)', keyword: 'coin' },
    { match: /diphthong.*oy|\boy\b.*boy|oy.*\/oy\//, front: 'oy', back: 'oy — /oy/ as in boy (at the end)', keyword: 'boy' },
    { match: /vowel team.*oo|\boo\b.*moon|\boo\b.*book/, front: 'oo', back: 'oo — /oo/ as in moon OR /ʊ/ as in book (two sounds!)', keyword: 'moon / book' },
    { match: /\baw\b.*saw|\baw\b.*\/aw\//, front: 'aw', back: 'aw — /aw/ as in saw', keyword: 'saw' },
    { match: /\bau\b.*haul|\bau\b.*\/aw\//, front: 'au', back: 'au — /aw/ as in haul', keyword: 'haul' },
    { match: /\bew\b.*new|\bew\b.*long u/, front: 'ew', back: 'ew — /oo/ as in new', keyword: 'new' },
    { match: /\bue\b.*blue|\bue\b.*true/, front: 'ue', back: 'ue — /oo/ as in blue', keyword: 'blue' },
    { match: /\bigh\b/, front: 'igh', back: 'igh — /ī/ as in light', keyword: 'light' },
    { match: /r-controlled.*\bar\b|bossy r.*\bar\b|\bar\s*=\s*\/ar\//, front: 'ar', back: 'ar — /ar/ as in car (bossy r)', keyword: 'car' },
    { match: /r-controlled.*\bor\b|bossy r.*\bor\b|\bor\s*=\s*\/or\//, front: 'or', back: 'or — /or/ as in corn (bossy r)', keyword: 'corn' },
    { match: /r-controlled.*\ber\b|er,\s*ir,\s*ur|\ber\s*=\s*\/er\//, front: 'er', back: 'er — /er/ as in her', keyword: 'her' },
    { match: /r-controlled.*\bir\b|er,\s*ir,\s*ur|\bir\s*=\s*\/er\//, front: 'ir', back: 'ir — /er/ as in bird', keyword: 'bird' },
    { match: /r-controlled.*\bur\b|er,\s*ir,\s*ur|\bur\s*=\s*\/er\//, front: 'ur', back: 'ur — /er/ as in fur', keyword: 'fur' },
    { match: /soft.?c/, front: 'c (soft)', back: 'c — /s/ before e, i, y (as in ice)', keyword: 'ice' },
    { match: /soft.?g/, front: 'g (soft)', back: 'g — /j/ before e, i, y (as in gem)', keyword: 'gem' },
    { match: /-tion/, front: '-tion', back: '-tion — /shun/ as in action', keyword: 'action' },
    { match: /-le\b|consonant.?le/, front: '-le', back: '-le — last syllable as in table (ta/ble)', keyword: 'table' },
    { match: /kn-/, front: 'kn', back: 'kn — /n/ as in knee (k is silent)', keyword: 'knee' },
    { match: /wr-/, front: 'wr', back: 'wr — /r/ as in write (w is silent)', keyword: 'write' },
    { match: /-mb\b/, front: '-mb', back: '-mb — /m/ as in lamb (b is silent)', keyword: 'lamb' },
  ];

  const combined = title + ' ' + target;
  for (const p of patterns) {
    if (p.match.test(combined)) {
      results.push(p);
    }
  }

  // Vowel isolation week
  if (combined.includes('isolated vowel') || combined.includes('vowel sounds')) {
    return [
      { front: 'a', back: 'a — two sounds: /ă/ (apple) and /ā/ (cake)', keyword: 'apple / cake' },
      { front: 'e', back: 'e — two sounds: /ĕ/ (egg) and /ē/ (eat)', keyword: 'egg / eat' },
      { front: 'i', back: 'i — two sounds: /ĭ/ (itch) and /ī/ (ice)', keyword: 'itch / ice' },
      { front: 'o', back: 'o — two sounds: /ŏ/ (ox) and /ō/ (open)', keyword: 'ox / open' },
      { front: 'u', back: 'u — two sounds: /ŭ/ (up) and /ū/ (use)', keyword: 'up / use' },
    ];
  }

  return results;
}

function getHeartWordInstructions(hearts) {
  if (!hearts || hearts.length === 0) return [];
  return hearts.map(word => ({
    item: `Heart word card: "${word}"`,
    instructions: `FRONT: Write "${word}" in large letters. BACK: Write the sounds and mark the tricky part with a heart. Example for "said": FRONT → said. BACK → /s/ - /e/ - /d/ — draw a heart over "ai" (the tricky part that says /e/ instead of /ay/).`,
  }));
}

export function getMaterialsForDay(week, day) {
  if (!week || day === 'wednesday') return null;

  const r = real(week.sampleWords);
  const ns = nonsense(week.sampleWords);
  const spelling = week.spellingList || [];
  const hearts = week.heartWords || [];
  const phonograms = getNewPhonograms(week);

  const sessionMaterials = new Set();
  const prepBeforeSession = [];

  if (day === 'monday') {
    // Phonogram cards
    if (phonograms.length > 0) {
      prepBeforeSession.push({
        task: 'Make new phonogram flashcard(s)',
        details: phonograms.map(p =>
          `CARD: Front → "${p.front}" (large, clear). Back → "${p.back}". Keyword: ${p.keyword}.`
        ).join('\n'),
      });
    }
    // Reading Bingo — fill all 16 squares with specific words
    const bingoWords = [...r.slice(0, 10), ...ns.slice(0, 2)];
    const reviewForBingo = getReviewWords(week.week, 16 - bingoWords.length);
    const fullBingo = [...bingoWords, ...reviewForBingo].slice(0, 16);
    if (fullBingo.length > 0) {
      prepBeforeSession.push({
        task: 'Make Reading Bingo grid',
        details: `Draw a 4x4 grid on paper (16 squares). Write one word per square:\n${fullBingo.map((w, i) => `  Square ${i + 1}: ${w}`).join('\n')}`,
      });
    }
    sessionMaterials.add('Phonogram flashcard deck');
    sessionMaterials.add('Timer (phone works)');
    sessionMaterials.add('Whiteboard + dry-erase marker');
    sessionMaterials.add('Montessori movable alphabet');
    sessionMaterials.add('Sand-writing kit');
    sessionMaterials.add('Paper + pencil');
    sessionMaterials.add('Double-line paper (for handwriting)');
    sessionMaterials.add('Reading Bingo grid (made before session)');

  } else if (day === 'friday') {
    // Word Hunt cards
    const huntWords = r.slice(0, 10);
    if (huntWords.length > 0) {
      prepBeforeSession.push({
        task: 'Write Word Hunt cards and hide around the room',
        details: `Write each word below on a separate index card (large, clear print). Hide them around the room before the session.\n${huntWords.map((w, i) => `  Card ${i + 1}: "${w}"`).join('\n')}`,
      });
    }
    // Friday probe — list specific words
    const probeReal = r.slice(0, 15);
    const probeNonsense = ns.slice(0, 5);
    const probeReview = getReviewWords(week.week, 10);
    const allProbeWords = [...probeReal, ...probeNonsense, ...probeReview];
    prepBeforeSession.push({
      task: 'Prepare Friday probe sheet',
      details: `Write these words in rows across a page (large, clear print). He reads as many as he can in 1 minute.\n\n${allProbeWords.map((w, i) => `${w}${(i + 1) % 5 === 0 ? '\n' : '   '}`).join('')}`,
    });
    sessionMaterials.add('Phonogram flashcard deck (spread on table for Card Race)');
    sessionMaterials.add('Sand-writing kit');
    sessionMaterials.add('Timer');
    sessionMaterials.add('Montessori movable alphabet');
    sessionMaterials.add('Paper + pencil');
    sessionMaterials.add('Wall chart + marker for WCPM score');
    sessionMaterials.add('Friday probe sheet (made before session)');
    sessionMaterials.add('Hidden Word Hunt cards (hidden before session)');

  } else if (day === 'tuesday') {
    // Roll-a-Word dice
    const onsets = [...new Set(r.slice(0, 12).map(w => {
      const lower = w.toLowerCase();
      for (const d of ['sh', 'ch', 'th', 'wh', 'qu']) { if (lower.startsWith(d)) return d; }
      return lower[0];
    }))].slice(0, 6);
    const rimes = [...new Set(r.slice(0, 12).map(w => {
      const lower = w.toLowerCase();
      for (const d of ['sh', 'ch', 'th', 'ck', 'tch', 'ng', 'nk']) { if (lower.endsWith(d)) return '-' + lower.slice(lower.length - d.length - 1); }
      return '-' + lower.slice(1);
    }))].slice(0, 6);
    prepBeforeSession.push({
      task: 'Make Roll-a-Word dice',
      details: `Make 2 paper cubes (fold from paper, or tape paper over small blocks).\n\nDIE 1 — ONSETS (write one on each face):\n${onsets.map((o, i) => `  Face ${i + 1}: ${o}`).join('\n')}\n\nDIE 2 — RIMES (write one on each face):\n${rimes.map((r, i) => `  Face ${i + 1}: ${r}`).join('\n')}\n\nHe rolls both dice, blends the onset + rime, reads the result.`,
    });
    // SRSD organizer
    const srsd = week.srsdStage || '';
    if (srsd.includes('WWW')) {
      prepBeforeSession.push({
        task: 'Draw WWW graphic organizer',
        details: 'On a blank piece of paper, draw 7 boxes in a vertical column. Label each box:\n  Box 1: "Who is the main character?"\n  Box 2: "When does it happen?"\n  Box 3: "Where does it happen?"\n  Box 4: "What does the character want?"\n  Box 5: "What happens?" (events)\n  Box 6: "How does it end?"\n  Box 7: "How does the character feel?"',
      });
    } else if (srsd.includes('TREE')) {
      prepBeforeSession.push({
        task: 'Draw TREE graphic organizer',
        details: 'On a blank piece of paper, draw a tree shape (or 4 boxes):\n  TRUNK: "T — Topic sentence: What is my opinion?"\n  BRANCH 1: "R — Reason 1: Why?"\n  BRANCH 2: "R — Reason 2: Why?"\n  BRANCH 3: "R — Reason 3: Why?"\n  Under each branch: "E — Explain this reason"\n  GROUND: "E — Ending: Restate opinion differently"',
      });
    } else if (srsd.includes('TIDE')) {
      prepBeforeSession.push({
        task: 'Draw TIDE graphic organizer',
        details: 'On a blank piece of paper, draw 4 boxes:\n  Box 1: "T — Topic: What am I writing about?"\n  Box 2: "I — Important details: The main facts"\n  Box 3: "D — Details: Smaller facts that support"\n  Box 4: "E — End: What\'s important about this?"',
      });
    }
    sessionMaterials.add('Phonogram flashcard deck');
    sessionMaterials.add('Whiteboard + dry-erase marker');
    sessionMaterials.add('Montessori movable alphabet');
    sessionMaterials.add('Paper + pencil');
    sessionMaterials.add('Double-line paper (for handwriting)');
    sessionMaterials.add('Roll-a-Word dice (made before session)');
    sessionMaterials.add('Play-dough, pipe cleaners, or Wikki Stix (for Build It handwriting)');
    sessionMaterials.add('SRSD graphic organizer (drawn before session)');

  } else if (day === 'thursday') {
    // Sentence Surgeon
    const surgeonWords = r.slice(0, 6);
    if (surgeonWords.length >= 3) {
      prepBeforeSession.push({
        task: 'Cut sentence strips for Sentence Surgeon',
        details: `Write 2-3 short sentences on paper using this week's words. Then CUT each sentence into individual words.\n\nSentence 1: "The ${surgeonWords[0]} is on the ${surgeonWords[2]}."\nSentence 2: "I can see a ${surgeonWords[1]} and a ${surgeonWords[3] || surgeonWords[0]}."\n${surgeonWords.length >= 5 ? `Sentence 3: "The ${surgeonWords[4]} is very ${surgeonWords[0]}."` : ''}\n\nCut each word into its own strip. Mix them up in a pile. He reassembles and reads.`,
      });
    }
    // Spelling Tic-Tac-Toe
    if (spelling.length > 0 && !spelling[0].includes('Cumulative')) {
      const gridWords = [...spelling];
      while (gridWords.length < 9) gridWords.push(spelling[gridWords.length % spelling.length]);
      prepBeforeSession.push({
        task: 'Draw Spelling Tic-Tac-Toe grid',
        details: `Draw a 3x3 grid on paper. Write one word in each square:\n\n  ${gridWords[0]}  |  ${gridWords[1]}  |  ${gridWords[2]}\n  ${gridWords[3]}  |  ${gridWords[4]}  |  ${gridWords[5]}\n  ${gridWords[6]}  |  ${gridWords[7]}  |  ${gridWords[8]}\n\nTo claim a square: he spells the word aloud correctly AND writes it.`,
      });
    }
    prepBeforeSession.push({
      task: 'Pull out Tuesday\'s draft',
      details: 'Find the composition work from Tuesday. He\'ll continue writing today.',
    });
    sessionMaterials.add('Phonogram flashcard deck (spread on table for Beat the Parent)');
    sessionMaterials.add('Whiteboard + dry-erase marker');
    sessionMaterials.add('Sand-writing kit');
    sessionMaterials.add('Paper + pencil');
    sessionMaterials.add('Double-line paper (for handwriting)');
    sessionMaterials.add('Sentence strips (cut before session)');
    sessionMaterials.add('Spelling Tic-Tac-Toe grid (drawn before session)');
    sessionMaterials.add('Tuesday\'s draft (for continued composition)');
    sessionMaterials.add('Wall chart for spelling experiment score');
  }

  // Add decodable
  if (week.decodable && !week.decodable.startsWith('None')) {
    sessionMaterials.add(`This week's decodable text`);
  }

  // Week-specific items
  const weekSpecific = [];
  if (week.decodable && !week.decodable.startsWith('None')) {
    weekSpecific.push(`Decodable: ${week.decodable}`);
  }
  if (hearts.length > 0) {
    const heartInstructions = getHeartWordInstructions(hearts);
    for (const h of heartInstructions) {
      weekSpecific.push(`${h.item} — ${h.instructions}`);
    }
  }
  if (spelling.length > 0 && !spelling[0].includes('Cumulative')) {
    weekSpecific.push(`Spelling words for reference: ${spelling.join(', ')}`);
  }
  if (week.isAssessmentWeek) {
    weekSpecific.push('Assessment materials — see the Assessments tab for the full checklist and what to print');
  }

  return {
    sessionMaterials: [...sessionMaterials].sort(),
    weekSpecific,
    prepBeforeSession,
  };
}

export function getMaterialsForWeek(week) {
  if (!week) return null;

  const r = real(week.sampleWords);
  const ns = nonsense(week.sampleWords);
  const spelling = week.spellingList || [];
  const hearts = week.heartWords || [];
  const phonograms = getNewPhonograms(week);

  const always = [
    'Montessori movable alphabet (red consonants, blue vowels)',
    'Sand-writing kit',
    'Whiteboard + dry-erase markers (or laminated paper + markers)',
    'Paper + pencils',
    'Double-line paper (for handwriting)',
    'Phonogram flashcard deck',
    'Timer (phone works)',
    'Index cards',
  ];

  const thisWeek = [];

  if (week.decodable && !week.decodable.startsWith('None') && !week.decodable.startsWith('Pick') && !week.decodable.startsWith('Re-read')) {
    thisWeek.push({ item: `Decodable text`, note: week.decodable });
  }

  if (phonograms.length > 0) {
    thisWeek.push({
      item: `New phonogram cards to make (${phonograms.length} cards)`,
      note: phonograms.map(p => `Front: "${p.front}" → Back: "${p.back}"`).join('. '),
    });
  }

  if (hearts.length > 0) {
    thisWeek.push({
      item: `Heart word cards: ${hearts.join(', ')}`,
      note: `Write each word on an index card. On the back, write the sounds and draw a heart over the irregular/tricky letter(s). Example: "said" → /s/-/e/-/d/ → heart over "ai".`,
    });
  }

  const srsd = week.srsdStage || '';
  if (srsd.includes('WWW')) {
    thisWeek.push({ item: 'WWW graphic organizer', note: 'Draw 7 labeled boxes: Who, When, Where, What want, What happens, How ends, How feels. Fresh copy for Tuesday.' });
  } else if (srsd.includes('TREE')) {
    thisWeek.push({ item: 'TREE graphic organizer', note: 'Draw tree or 4 boxes: Topic, Reasons (3 branches), Explain each, Ending. Fresh copy for Tuesday.' });
  } else if (srsd.includes('TIDE')) {
    thisWeek.push({ item: 'TIDE graphic organizer', note: 'Draw 4 boxes: Topic, Important details, Details, End. Fresh copy for Tuesday.' });
  }

  if (week.isAssessmentWeek) {
    thisWeek.push({ item: 'Assessment materials', note: 'See the Assessments tab for the full list. Print DIBELS probe sheets from acadiencelearning.org (free). PAST from thepasttest.com (free).' });
  }

  const prepByDay = {
    monday: [],
    tuesday: [],
    thursday: [],
    friday: [],
  };

  const reviewWords = getReviewWords(week.week, 6);

  // Monday prep
  if (phonograms.length > 0) {
    prepByDay.monday.push(`Make ${phonograms.length} phonogram card(s): ${phonograms.map(p => `"${p.front}" (front) / "${p.back}" (back)`).join('; ')}`);
  }
  const weekBingoWords = [...r.slice(0, 10), ...ns.slice(0, 2), ...reviewWords].slice(0, 16);
  if (weekBingoWords.length > 0) {
    prepByDay.monday.push(`Make Reading Bingo grid (4x4) with: ${weekBingoWords.join(', ')}`);
  }

  // Tuesday prep
  const onsets = [...new Set(r.slice(0, 8).map(w => w.toLowerCase().startsWith('sh') || w.toLowerCase().startsWith('ch') || w.toLowerCase().startsWith('th') || w.toLowerCase().startsWith('wh') || w.toLowerCase().startsWith('qu') ? w.slice(0, 2) : w[0]))].slice(0, 6);
  const rimeSet = [...new Set(r.slice(0, 8).map(w => '-' + w.slice(1)))].slice(0, 6);
  prepByDay.tuesday.push(`Make Roll-a-Word dice. Die 1 faces: ${onsets.join(', ')}. Die 2 faces: ${rimeSet.join(', ')}`);
  if (srsd.includes('WWW')) prepByDay.tuesday.push('Draw WWW organizer (7 boxes: Who/When/Where/Want/Happens/Ends/Feels)');
  else if (srsd.includes('TREE')) prepByDay.tuesday.push('Draw TREE organizer (Topic/Reasons/Explain/Ending)');
  else if (srsd.includes('TIDE')) prepByDay.tuesday.push('Draw TIDE organizer (Topic/Important/Details/End)');

  // Thursday prep
  if (r.length >= 3) {
    prepByDay.thursday.push(`Cut sentence strips: write "The ${r[0]} is on the ${r[2]}." and "I can see a ${r[1]}." — cut into individual words`);
  }
  if (spelling.length > 0 && !spelling[0].includes('Cumulative')) {
    prepByDay.thursday.push(`Draw 3x3 Tic-Tac-Toe grid with: ${spelling.join(', ')} (repeat to fill 9 squares)`);
  }
  prepByDay.thursday.push('Pull out Tuesday\'s draft');

  // Friday prep
  prepByDay.friday.push(`Write these on index cards, hide around room: ${r.slice(0, 10).join(', ')}`);
  const probeWords = [...r.slice(0, 10), ...ns.slice(0, 4), ...reviewWords.slice(0, 6)];
  prepByDay.friday.push(`Write Friday probe sheet with these words in rows: ${probeWords.join(', ')}`);

  return { always, thisWeek, prepByDay };
}
