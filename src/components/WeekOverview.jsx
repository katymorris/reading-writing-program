import { getWeek, getPhase } from '../data/curriculum';
import { WeekMaterials } from './MaterialsList';

export default function WeekOverview({ weekNumber, onSelectDay }) {
  const week = getWeek(weekNumber);
  if (!week) return <div className="content-area"><p>Week not found.</p></div>;

  const phase = getPhase(week.phase);

  return (
    <div className="content-area">
      <div className="week-overview">
        <div className="week-overview-header">
          <div className="week-badge-large">Week {week.week}</div>
          <div>
            <h1>{week.title}</h1>
            <p className="phase-tag">{phase?.name}</p>
          </div>
          {week.isAssessmentWeek && (
            <span className="assessment-tag">Assessment Week</span>
          )}
        </div>

        <div className="overview-grid">
          <div className="overview-card">
            <h3>Phonics Target</h3>
            <p>{week.phonicsTarget}</p>
          </div>

          <div className="overview-card">
            <h3>Sample Words</h3>
            <div className="word-chips">
              {week.sampleWords.map((word, i) => (
                <span key={i} className={`word-chip ${word.endsWith('*') ? 'nonsense' : ''}`}>
                  {word.replace('*', '')}
                  {word.endsWith('*') && <sup title="nonsense word">ns</sup>}
                </span>
              ))}
            </div>
          </div>

          <div className="overview-card">
            <h3>Spelling List (5 words)</h3>
            <div className="word-chips spelling">
              {week.spellingList.map((word, i) => (
                <span key={i} className="word-chip spelling-word">{word}</span>
              ))}
            </div>
          </div>

          {week.heartWords.length > 0 && (
            <div className="overview-card">
              <h3>Heart Words</h3>
              <div className="word-chips">
                {week.heartWords.map((word, i) => (
                  <span key={i} className="word-chip heart-word">{word}</span>
                ))}
              </div>
            </div>
          )}

          <div className="overview-card">
            <h3>Decodable Text</h3>
            <p>{week.decodable}</p>
          </div>

          <div className="overview-card">
            <h3>Sentence Focus</h3>
            <p>{week.sentenceFocus}</p>
          </div>

          <div className="overview-card">
            <h3>Writing / SRSD Focus</h3>
            <p>{week.writingFocus}</p>
            {week.srsdStage && <p className="srsd-tag">{week.srsdStage}</p>}
          </div>

          <div className="overview-card">
            <h3>Handwriting (HWT)</h3>
            <p>{week.hwtLetters || 'No handwriting specified this week'}</p>
          </div>

          <div className="overview-card mastery-card">
            <h3>Master by Friday</h3>
            <p>{week.masterByFriday}</p>
          </div>

          {week.notes && (
            <div className="overview-card notes-card">
              <h3>Week Notes</h3>
              <p>{week.notes}</p>
            </div>
          )}
        </div>

        <WeekMaterials week={week} />

        <div className="day-nav-cards">
          <h2>Daily Sessions</h2>
          <div className="day-cards-row">
            {[
              { day: 'monday', label: 'Monday', type: 'Reading-Heavy', time: '45 min' },
              { day: 'tuesday', label: 'Tuesday', type: 'Writing-Heavy', time: '45 min' },
              { day: 'wednesday', label: 'Wednesday', type: 'Off / Make-up', time: '--' },
              { day: 'thursday', label: 'Thursday', type: 'Writing-Heavy', time: '45 min' },
              { day: 'friday', label: 'Friday', type: 'Reading-Heavy + Probe', time: '45 min' },
            ].map(d => (
              <button
                key={d.day}
                className={`day-card ${d.day === 'wednesday' ? 'off-card' : ''}`}
                onClick={() => onSelectDay(d.day)}
              >
                <span className="day-card-label">{d.label}</span>
                <span className="day-card-type">{d.type}</span>
                <span className="day-card-time">{d.time}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
