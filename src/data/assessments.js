// Assessment schedules for each assessment week
// Revised to match CORE Phonics Survey placement for Ronnie
// Assessment weeks: 1, 6, 14, 22, 30, 36, 43, 48

export const assessmentSchedules = {
  1: {
    label: 'Remaining Baselines (CORE already done)',
    description: 'CORE Phonics Survey was already administered. This week captures the baselines CORE did not measure: PAST, DIBELS fluency, spelling inventory, and writing probe. Run these alongside the isolated-vowel instruction.',
    assessments: [
      {
        id: 'past',
        name: 'PAST (Phonological Awareness Screening Test)',
        description: 'Kilpatrick PA assessment. Places PA development by level. Important given CAS profile.',
        day: 'monday',
        scoreFields: [
          { key: 'level', label: 'Level reached', type: 'text' },
          { key: 'ceiling', label: 'Ceiling item', type: 'text' },
        ],
      },
      {
        id: 'dibels-nwf',
        name: 'DIBELS NWF (Nonsense Word Fluency)',
        description: 'Pseudoword fluency — shows whether decoding is accurate-but-slow vs. accurate-and-automatic.',
        day: 'tuesday',
        scoreFields: [
          { key: 'cls', label: 'Correct Letter Sounds (CLS)', type: 'number' },
          { key: 'wrc', label: 'Whole Words Read Correctly (WRC)', type: 'number' },
        ],
      },
      {
        id: 'dibels-orf',
        name: 'DIBELS ORF (Oral Reading Fluency)',
        description: 'Connected-text fluency baseline.',
        day: 'tuesday',
        scoreFields: [
          { key: 'wcpm', label: 'Words Correct Per Minute (WCPM)', type: 'number' },
          { key: 'errors', label: 'Errors', type: 'number' },
          { key: 'accuracy', label: 'Accuracy %', type: 'number' },
        ],
      },
      {
        id: 'cbm-writing',
        name: 'CBM Writing Probe (3 min)',
        description: 'Story starter. 1 min think, 3 min write.',
        day: 'thursday',
        scoreFields: [
          { key: 'tww', label: 'Total Words Written (TWW)', type: 'number' },
          { key: 'wsc', label: 'Words Spelled Correctly (WSC)', type: 'number' },
          { key: 'cws', label: 'Correct Word Sequences (CWS)', type: 'number' },
        ],
      },
      {
        id: 'wtw-psi',
        name: 'Words Their Way - Primary Spelling Inventory',
        description: '26-word test that places spelling by developmental stage. Spelling typically lags reading in dyslexia.',
        day: 'friday',
        scoreFields: [
          { key: 'words-correct', label: 'Words spelled correctly (/26)', type: 'number' },
          { key: 'feature-score', label: 'Feature points', type: 'number' },
          { key: 'stage', label: 'Developmental stage', type: 'text' },
        ],
      },
      {
        id: 'vowel-sounds',
        name: 'Isolated Vowel Sounds Check',
        description: 'Can he produce both long and short sounds for each vowel (a, e, i, o, u) on demand? This is the Week 1 phonics target.',
        day: 'friday',
        scoreFields: [
          { key: 'a-short', label: 'Short a correct?', type: 'text' },
          { key: 'a-long', label: 'Long a correct?', type: 'text' },
          { key: 'e-short', label: 'Short e correct?', type: 'text' },
          { key: 'e-long', label: 'Long e correct?', type: 'text' },
          { key: 'i-short', label: 'Short i correct?', type: 'text' },
          { key: 'i-long', label: 'Long i correct?', type: 'text' },
          { key: 'o-short', label: 'Short o correct?', type: 'text' },
          { key: 'o-long', label: 'Long o correct?', type: 'text' },
          { key: 'u-short', label: 'Short u correct?', type: 'text' },
          { key: 'u-long', label: 'Long u correct?', type: 'text' },
        ],
      },
    ],
  },
  6: {
    label: 'Phase 1 Closeout — Integration Check',
    description: 'Verify that CORE gaps are closed before starting Phase 2. Rerun targeted CORE sections (Part D vowel sounds, Part G digraphs/-tch) plus DIBELS fluency. Compare to Week 1 baselines.',
    assessments: [
      {
        id: 'core-part-d',
        name: 'CORE Phonics Part D — Vowel Sounds (rerun)',
        description: 'Both long and short sounds for all 5 vowels in isolation. Target: all correct.',
        day: 'friday',
        scoreFields: [
          { key: 'score', label: 'Correct vowel sounds (/10)', type: 'number' },
          { key: 'errors', label: 'Which vowels still wobbly', type: 'text' },
        ],
      },
      {
        id: 'core-part-g',
        name: 'CORE Phonics Part G — Digraphs/-tch (rerun)',
        description: 'Real words AND pseudowords with sh, ch, th, wh, ck, -tch. Target: 90%+ including pseudowords.',
        day: 'friday',
        scoreFields: [
          { key: 'real-words', label: 'Real words correct (/5)', type: 'number' },
          { key: 'pseudo-words', label: 'Pseudowords correct (/5)', type: 'number' },
          { key: 'tch-real', label: '-tch real words (/5)', type: 'number' },
          { key: 'tch-pseudo', label: '-tch pseudowords (/5)', type: 'number' },
        ],
      },
      {
        id: 'dibels-nwf',
        name: 'DIBELS NWF',
        day: 'friday',
        scoreFields: [
          { key: 'cls', label: 'CLS', type: 'number' },
          { key: 'wrc', label: 'WRC', type: 'number' },
        ],
      },
      {
        id: 'dibels-orf',
        name: 'DIBELS ORF',
        day: 'friday',
        scoreFields: [
          { key: 'wcpm', label: 'WCPM', type: 'number' },
          { key: 'accuracy', label: 'Accuracy %', type: 'number' },
        ],
      },
      {
        id: 'portfolio',
        name: 'Phase 1 Narrative Portfolio',
        description: 'Compile best narrative pieces from Weeks 1-6.',
        day: 'friday',
        scoreFields: [
          { key: 'pieces', label: 'Number of pieces', type: 'number' },
        ],
      },
    ],
  },
  14: {
    label: 'Mid-Phase 2 Progress Check',
    description: 'Verify trajectory on magic-e and early vowel teams. Compare to Week 1 and Week 6.',
    assessments: [
      {
        id: 'dibels-nwf',
        name: 'DIBELS NWF',
        day: 'friday',
        scoreFields: [
          { key: 'cls', label: 'CLS', type: 'number' },
          { key: 'wrc', label: 'WRC', type: 'number' },
        ],
      },
      {
        id: 'dibels-orf',
        name: 'DIBELS ORF',
        day: 'friday',
        scoreFields: [
          { key: 'wcpm', label: 'WCPM', type: 'number' },
          { key: 'accuracy', label: 'Accuracy %', type: 'number' },
        ],
      },
      {
        id: 'core-targeted',
        name: 'CORE Phonics (targeted: Parts I-J)',
        description: 'Check magic-e and vowel team sections.',
        day: 'friday',
        scoreFields: [
          { key: 'mastered-through', label: 'Mastered through', type: 'text' },
          { key: 'instructional', label: 'Instructional level', type: 'text' },
        ],
      },
      {
        id: 'past',
        name: 'PAST',
        day: 'friday',
        scoreFields: [
          { key: 'level', label: 'Level reached', type: 'text' },
        ],
      },
      {
        id: 'cbm-writing',
        name: 'CBM Writing Probe',
        day: 'tuesday',
        scoreFields: [
          { key: 'tww', label: 'TWW', type: 'number' },
          { key: 'wsc', label: 'WSC', type: 'number' },
          { key: 'cws', label: 'CWS', type: 'number' },
        ],
      },
    ],
  },
  22: {
    label: 'Phase 2 Closeout — Full Battery',
    description: 'Compare to Weeks 1, 6, 14. CORE Parts D, G, H should all be at 90%+ including pseudowords. Compile early-fall portfolio.',
    assessments: [
      {
        id: 'dibels-nwf',
        name: 'DIBELS NWF',
        day: 'friday',
        scoreFields: [
          { key: 'cls', label: 'CLS', type: 'number' },
          { key: 'wrc', label: 'WRC', type: 'number' },
        ],
      },
      {
        id: 'dibels-orf',
        name: 'DIBELS ORF',
        day: 'friday',
        scoreFields: [
          { key: 'wcpm', label: 'WCPM', type: 'number' },
          { key: 'errors', label: 'Errors', type: 'number' },
          { key: 'accuracy', label: 'Accuracy %', type: 'number' },
        ],
      },
      {
        id: 'core-full',
        name: 'CORE Phonics Survey (full)',
        description: 'Full survey. Track Parts D, G, H specifically given Ronnie\'s profile.',
        day: 'friday',
        scoreFields: [
          { key: 'part-d', label: 'Part D vowel sounds (/10)', type: 'number' },
          { key: 'part-g-real', label: 'Part G real words (/15)', type: 'number' },
          { key: 'part-g-pseudo', label: 'Part G pseudowords (/15)', type: 'number' },
          { key: 'part-h', label: 'Part H r-controlled (/15)', type: 'number' },
          { key: 'mastered-through', label: 'Mastered through', type: 'text' },
        ],
      },
      {
        id: 'past',
        name: 'PAST',
        day: 'friday',
        scoreFields: [
          { key: 'level', label: 'Level reached', type: 'text' },
        ],
      },
      {
        id: 'cbm-writing',
        name: 'CBM Writing Probe',
        day: 'tuesday',
        scoreFields: [
          { key: 'tww', label: 'TWW', type: 'number' },
          { key: 'wsc', label: 'WSC', type: 'number' },
          { key: 'cws', label: 'CWS', type: 'number' },
        ],
      },
      {
        id: 'wtw-psi',
        name: 'Words Their Way - Spelling Inventory',
        day: 'friday',
        scoreFields: [
          { key: 'words-correct', label: 'Words correct (/26)', type: 'number' },
          { key: 'feature-score', label: 'Feature points', type: 'number' },
          { key: 'stage', label: 'Stage', type: 'text' },
        ],
      },
      {
        id: 'writing-rubric',
        name: '6+1 Trait Writing Rubric',
        description: 'Holistic rubric on a recent writing sample.',
        day: 'friday',
        scoreFields: [
          { key: 'ideas', label: 'Ideas', type: 'number' },
          { key: 'organization', label: 'Organization', type: 'number' },
          { key: 'voice', label: 'Voice', type: 'number' },
          { key: 'word-choice', label: 'Word Choice', type: 'number' },
          { key: 'sentence-fluency', label: 'Sentence Fluency', type: 'number' },
          { key: 'conventions', label: 'Conventions', type: 'number' },
        ],
      },
      {
        id: 'portfolio',
        name: 'Early-Fall Portfolio',
        description: 'Compile 8-10 best pieces.',
        day: 'friday',
        scoreFields: [
          { key: 'pieces', label: 'Number of pieces', type: 'number' },
        ],
      },
    ],
  },
  30: {
    label: 'Mid-Winter Progress Check',
    description: 'Verify trajectory on multisyllable patterns and morphology.',
    assessments: [
      {
        id: 'dibels-nwf',
        name: 'DIBELS NWF',
        day: 'friday',
        scoreFields: [
          { key: 'cls', label: 'CLS', type: 'number' },
          { key: 'wrc', label: 'WRC', type: 'number' },
        ],
      },
      {
        id: 'dibels-orf',
        name: 'DIBELS ORF',
        day: 'friday',
        scoreFields: [
          { key: 'wcpm', label: 'WCPM', type: 'number' },
          { key: 'accuracy', label: 'Accuracy %', type: 'number' },
        ],
      },
      {
        id: 'core-targeted',
        name: 'CORE Phonics (multisyllable section)',
        day: 'friday',
        scoreFields: [
          { key: 'mastered-through', label: 'Mastered through', type: 'text' },
          { key: 'instructional', label: 'Instructional level', type: 'text' },
        ],
      },
      {
        id: 'cbm-writing',
        name: 'CBM Writing Probe',
        day: 'tuesday',
        scoreFields: [
          { key: 'tww', label: 'TWW', type: 'number' },
          { key: 'wsc', label: 'WSC', type: 'number' },
          { key: 'cws', label: 'CWS', type: 'number' },
        ],
      },
    ],
  },
  36: {
    label: 'Phase 3 Closeout — Full Battery',
    description: 'Growth curve should be visible across 6+ data points. Big celebration of 36 weeks.',
    assessments: [
      {
        id: 'dibels-nwf',
        name: 'DIBELS NWF',
        day: 'friday',
        scoreFields: [
          { key: 'cls', label: 'CLS', type: 'number' },
          { key: 'wrc', label: 'WRC', type: 'number' },
        ],
      },
      {
        id: 'dibels-orf',
        name: 'DIBELS ORF',
        day: 'friday',
        scoreFields: [
          { key: 'wcpm', label: 'WCPM', type: 'number' },
          { key: 'errors', label: 'Errors', type: 'number' },
          { key: 'accuracy', label: 'Accuracy %', type: 'number' },
        ],
      },
      {
        id: 'dibels-daze',
        name: 'DIBELS DAZE (if grade-appropriate)',
        description: 'Reading comprehension maze task.',
        day: 'friday',
        scoreFields: [
          { key: 'score', label: 'DAZE score', type: 'number' },
        ],
      },
      {
        id: 'core-full',
        name: 'CORE Phonics Survey (full)',
        day: 'friday',
        scoreFields: [
          { key: 'mastered-through', label: 'Mastered through', type: 'text' },
          { key: 'instructional', label: 'Instructional level', type: 'text' },
        ],
      },
      {
        id: 'past',
        name: 'PAST',
        day: 'friday',
        scoreFields: [
          { key: 'level', label: 'Level reached', type: 'text' },
        ],
      },
      {
        id: 'cbm-writing',
        name: 'CBM Writing Probe',
        day: 'tuesday',
        scoreFields: [
          { key: 'tww', label: 'TWW', type: 'number' },
          { key: 'wsc', label: 'WSC', type: 'number' },
          { key: 'cws', label: 'CWS', type: 'number' },
        ],
      },
      {
        id: 'wtw-psi',
        name: 'Words Their Way - Spelling Inventory',
        day: 'friday',
        scoreFields: [
          { key: 'words-correct', label: 'Words correct (/26)', type: 'number' },
          { key: 'feature-score', label: 'Feature points', type: 'number' },
          { key: 'stage', label: 'Stage', type: 'text' },
        ],
      },
      {
        id: 'writing-rubric',
        name: '6+1 Trait Writing Rubric',
        day: 'friday',
        scoreFields: [
          { key: 'ideas', label: 'Ideas', type: 'number' },
          { key: 'organization', label: 'Organization', type: 'number' },
          { key: 'voice', label: 'Voice', type: 'number' },
          { key: 'word-choice', label: 'Word Choice', type: 'number' },
          { key: 'sentence-fluency', label: 'Sentence Fluency', type: 'number' },
          { key: 'conventions', label: 'Conventions', type: 'number' },
        ],
      },
      {
        id: 'portfolio',
        name: 'Mid-Year Portfolio',
        description: 'Compile portfolio. Big celebration of growth.',
        day: 'friday',
        scoreFields: [
          { key: 'pieces', label: 'Number of pieces', type: 'number' },
        ],
      },
    ],
  },
  43: {
    label: 'Mid-Spring Check (Light)',
    description: 'Light single-day assessment. Confirm spring slope.',
    assessments: [
      {
        id: 'dibels-nwf',
        name: 'DIBELS NWF',
        day: 'friday',
        scoreFields: [
          { key: 'cls', label: 'CLS', type: 'number' },
          { key: 'wrc', label: 'WRC', type: 'number' },
        ],
      },
      {
        id: 'dibels-orf',
        name: 'DIBELS ORF',
        day: 'friday',
        scoreFields: [
          { key: 'wcpm', label: 'WCPM', type: 'number' },
          { key: 'accuracy', label: 'Accuracy %', type: 'number' },
        ],
      },
      {
        id: 'core-targeted',
        name: 'CORE Phonics (multisyllable section)',
        day: 'friday',
        scoreFields: [
          { key: 'mastered-through', label: 'Mastered through', type: 'text' },
          { key: 'instructional', label: 'Instructional level', type: 'text' },
        ],
      },
      {
        id: 'cbm-writing',
        name: 'CBM Writing Probe',
        day: 'tuesday',
        scoreFields: [
          { key: 'tww', label: 'TWW', type: 'number' },
          { key: 'wsc', label: 'WSC', type: 'number' },
          { key: 'cws', label: 'CWS', type: 'number' },
        ],
      },
    ],
  },
  48: {
    label: 'End-of-Year Full Battery',
    description: 'The comparison to Week 1 that pays for everything. Re-administer everything. Big celebration. Summer plan.',
    assessments: [
      {
        id: 'dibels-nwf',
        name: 'DIBELS NWF',
        day: 'friday',
        scoreFields: [
          { key: 'cls', label: 'CLS', type: 'number' },
          { key: 'wrc', label: 'WRC', type: 'number' },
        ],
      },
      {
        id: 'dibels-orf',
        name: 'DIBELS ORF',
        day: 'friday',
        scoreFields: [
          { key: 'wcpm', label: 'WCPM', type: 'number' },
          { key: 'errors', label: 'Errors', type: 'number' },
          { key: 'accuracy', label: 'Accuracy %', type: 'number' },
        ],
      },
      {
        id: 'dibels-daze',
        name: 'DIBELS DAZE',
        day: 'friday',
        scoreFields: [
          { key: 'score', label: 'DAZE score', type: 'number' },
        ],
      },
      {
        id: 'core-full',
        name: 'CORE Phonics Survey (full)',
        description: 'Compare all sections to initial CORE and Week 22 rerun.',
        day: 'friday',
        scoreFields: [
          { key: 'part-d', label: 'Part D vowel sounds (/10)', type: 'number' },
          { key: 'part-g', label: 'Part G digraphs (/15)', type: 'number' },
          { key: 'part-h', label: 'Part H r-controlled (/15)', type: 'number' },
          { key: 'mastered-through', label: 'Mastered through', type: 'text' },
        ],
      },
      {
        id: 'past',
        name: 'PAST',
        day: 'friday',
        scoreFields: [
          { key: 'level', label: 'Level reached', type: 'text' },
        ],
      },
      {
        id: 'cbm-writing',
        name: 'CBM Writing Probe',
        day: 'tuesday',
        scoreFields: [
          { key: 'tww', label: 'TWW', type: 'number' },
          { key: 'wsc', label: 'WSC', type: 'number' },
          { key: 'cws', label: 'CWS', type: 'number' },
        ],
      },
      {
        id: 'wtw-psi',
        name: 'Words Their Way - Primary Spelling Inventory',
        day: 'friday',
        scoreFields: [
          { key: 'words-correct', label: 'Words correct (/26)', type: 'number' },
          { key: 'feature-score', label: 'Feature points', type: 'number' },
          { key: 'stage', label: 'Stage', type: 'text' },
        ],
      },
      {
        id: 'writing-rubric',
        name: '6+1 Trait Writing Rubric',
        day: 'friday',
        scoreFields: [
          { key: 'ideas', label: 'Ideas', type: 'number' },
          { key: 'organization', label: 'Organization', type: 'number' },
          { key: 'voice', label: 'Voice', type: 'number' },
          { key: 'word-choice', label: 'Word Choice', type: 'number' },
          { key: 'sentence-fluency', label: 'Sentence Fluency', type: 'number' },
          { key: 'conventions', label: 'Conventions', type: 'number' },
        ],
      },
      {
        id: 'portfolio',
        name: 'Year-End Portfolio',
        description: 'Compile final portfolio (12-15 best pieces). Read Week 1 journal next to most recent piece.',
        day: 'friday',
        scoreFields: [
          { key: 'pieces', label: 'Number of pieces', type: 'number' },
        ],
      },
    ],
  },
};

export function getAssessmentSchedule(weekNumber) {
  return assessmentSchedules[weekNumber] || null;
}
