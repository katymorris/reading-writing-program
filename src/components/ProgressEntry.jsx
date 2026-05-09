import { useState } from 'react';

const PROGRESS_TYPES = [
  { value: 'wcpm', label: 'WCPM (Words Correct Per Minute)' },
  { value: 'nwf', label: 'DIBELS NWF (Nonsense Word Fluency)' },
  { value: 'orf', label: 'DIBELS ORF (Oral Reading Fluency)' },
  { value: 'spelling', label: 'Spelling Experiment Score' },
  { value: 'cbm-tww', label: 'CBM Total Words Written' },
  { value: 'cbm-wsc', label: 'CBM Words Spelled Correctly' },
  { value: 'cbm-cws', label: 'CBM Correct Word Sequences' },
  { value: 'past-level', label: 'PAST Level' },
  { value: 'core-phonics', label: 'CORE Phonics Survey' },
  { value: 'sentences', label: 'Sentences Written (composition)' },
  { value: 'behavior', label: 'Behavioral Note' },
  { value: 'other', label: 'Other' },
];

export default function ProgressEntry({ weekNumber, day, progress, onAdd }) {
  const [type, setType] = useState('wcpm');
  const [value, setValue] = useState('');
  const [entryNotes, setEntryNotes] = useState('');
  const [showForm, setShowForm] = useState(false);

  const weekProgress = progress.filter(p => p.week === weekNumber);

  function handleSubmit(e) {
    e.preventDefault();
    if (!value.trim()) return;
    onAdd({
      week: weekNumber,
      day,
      date: new Date().toISOString().split('T')[0],
      type,
      value: value.trim(),
      notes: entryNotes.trim(),
    });
    setValue('');
    setEntryNotes('');
    setShowForm(false);
  }

  return (
    <div className="progress-entry">
      <div className="progress-header">
        <h3>Progress Data</h3>
        {!showForm && (
          <button className="btn-primary btn-sm" onClick={() => setShowForm(true)}>
            + Record Data
          </button>
        )}
      </div>

      {showForm && (
        <form className="progress-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Type:</label>
            <select value={type} onChange={e => setType(e.target.value)}>
              {PROGRESS_TYPES.map(pt => (
                <option key={pt.value} value={pt.value}>{pt.label}</option>
              ))}
            </select>
          </div>
          <div className="form-row">
            <label>Value:</label>
            <input
              type="text"
              value={value}
              onChange={e => setValue(e.target.value)}
              placeholder="e.g., 45, Level 3, 4/5..."
              autoFocus
            />
          </div>
          <div className="form-row">
            <label>Notes:</label>
            <input
              type="text"
              value={entryNotes}
              onChange={e => setEntryNotes(e.target.value)}
              placeholder="Optional context..."
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-primary btn-sm">Save</button>
            <button type="button" className="btn-sm" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </form>
      )}

      {weekProgress.length > 0 ? (
        <div className="progress-table-wrap">
          <table className="progress-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Day</th>
                <th>Type</th>
                <th>Value</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {weekProgress.map((p, i) => (
                <tr key={i}>
                  <td>{p.date}</td>
                  <td>{p.day}</td>
                  <td>{PROGRESS_TYPES.find(pt => pt.value === p.type)?.label || p.type}</td>
                  <td className="progress-value">{p.value}</td>
                  <td>{p.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="no-data-message">No progress data recorded for this week yet.</p>
      )}
    </div>
  );
}
