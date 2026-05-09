import { useState, useEffect } from 'react';

const FIELDS = [
  { key: 'phonics', label: 'Phonics Target' },
  { key: 'spelling', label: 'Spelling Words' },
  { key: 'heartWords', label: 'Heart Words' },
  { key: 'decodable', label: 'Decodable Text' },
  { key: 'sentenceFocus', label: 'Sentence Focus' },
  { key: 'srsd', label: 'SRSD / Writing Focus' },
  { key: 'hwt', label: 'HWT Letters' },
  { key: 'dayNotes', label: 'Day-Specific Notes' },
];

export default function DayPlanEditor({ weekDefaults, dayPlan, onSave, isWritingDay }) {
  const [editing, setEditing] = useState(null);
  const [draft, setDraft] = useState('');

  // Merge week defaults with any per-day overrides
  const merged = {
    phonics: dayPlan?.phonics ?? weekDefaults.phonicsTarget,
    spelling: dayPlan?.spelling ?? (Array.isArray(weekDefaults.spellingList) ? weekDefaults.spellingList.join(', ') : weekDefaults.spellingList),
    heartWords: dayPlan?.heartWords ?? (Array.isArray(weekDefaults.heartWords) ? weekDefaults.heartWords.join(', ') : ''),
    decodable: dayPlan?.decodable ?? weekDefaults.decodable,
    sentenceFocus: dayPlan?.sentenceFocus ?? weekDefaults.sentenceFocus,
    srsd: dayPlan?.srsd ?? weekDefaults.srsdStage,
    hwt: dayPlan?.hwt ?? weekDefaults.hwtLetters,
    dayNotes: dayPlan?.dayNotes ?? '',
  };

  function startEdit(key) {
    setEditing(key);
    setDraft(merged[key] || '');
  }

  function saveField(key) {
    const updated = { ...(dayPlan || {}), [key]: draft };
    onSave(updated);
    setEditing(null);
  }

  function resetField(key) {
    if (!dayPlan) return;
    const updated = { ...dayPlan };
    delete updated[key];
    onSave(updated);
    setEditing(null);
  }

  function isOverridden(key) {
    return dayPlan && dayPlan[key] !== undefined && dayPlan[key] !== null;
  }

  // Filter fields — show everything except hide empty heart words
  const visibleFields = FIELDS.filter(f => {
    if (f.key === 'heartWords') return merged.heartWords;
    return true;
  });

  return (
    <div className="day-plan-editor">
      {visibleFields.map(field => (
        <div key={field.key} className={`plan-field ${isOverridden(field.key) ? 'overridden' : ''}`}>
          <div className="plan-field-header">
            <strong>{field.label}</strong>
            <div className="plan-field-actions">
              {isOverridden(field.key) && (
                <button
                  className="plan-reset-btn"
                  onClick={() => resetField(field.key)}
                  title="Reset to week default"
                >
                  Reset
                </button>
              )}
              {editing !== field.key && (
                <button
                  className="plan-edit-btn"
                  onClick={() => startEdit(field.key)}
                  title="Edit for this day"
                >
                  Edit
                </button>
              )}
            </div>
          </div>
          {editing === field.key ? (
            <div className="plan-field-edit">
              <textarea
                className="plan-field-textarea"
                value={draft}
                onChange={e => setDraft(e.target.value)}
                rows={field.key === 'dayNotes' ? 4 : 2}
                autoFocus
                onKeyDown={e => {
                  if (e.key === 'Escape') setEditing(null);
                  if (e.key === 'Enter' && !e.shiftKey && field.key !== 'dayNotes') {
                    e.preventDefault();
                    saveField(field.key);
                  }
                }}
              />
              <div className="plan-field-edit-actions">
                <button className="btn-primary btn-sm" onClick={() => saveField(field.key)}>Save</button>
                <button className="btn-sm btn-outline" onClick={() => setEditing(null)}>Cancel</button>
              </div>
            </div>
          ) : (
            <p className="plan-field-value">
              {merged[field.key] || <span className="plan-empty">Not set</span>}
              {isOverridden(field.key) && <span className="override-badge">edited</span>}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}
