import { useState } from 'react';
import { getAssessmentSchedule } from '../data/assessments';

export default function AssessmentTracker({ weekNumber, assessmentData, onUpdate }) {
  const schedule = getAssessmentSchedule(weekNumber);
  const [expandedId, setExpandedId] = useState(null);

  if (!schedule) return null;

  const dataKey = `week-${weekNumber}`;
  const weekData = assessmentData[dataKey] || {};

  function getAssessmentState(assessmentId) {
    return weekData[assessmentId] || { completed: false, scores: {}, notes: '' };
  }

  function toggleComplete(assessmentId) {
    const current = getAssessmentState(assessmentId);
    const updated = {
      ...weekData,
      [assessmentId]: {
        ...current,
        completed: !current.completed,
        completedDate: !current.completed ? new Date().toISOString().split('T')[0] : null,
      },
    };
    onUpdate(dataKey, updated);
  }

  function updateScore(assessmentId, fieldKey, value) {
    const current = getAssessmentState(assessmentId);
    const updated = {
      ...weekData,
      [assessmentId]: {
        ...current,
        scores: { ...current.scores, [fieldKey]: value },
      },
    };
    onUpdate(dataKey, updated);
  }

  function updateAssessmentNotes(assessmentId, notes) {
    const current = getAssessmentState(assessmentId);
    const updated = {
      ...weekData,
      [assessmentId]: { ...current, notes },
    };
    onUpdate(dataKey, updated);
  }

  const completedCount = schedule.assessments.filter(a => getAssessmentState(a.id).completed).length;
  const totalCount = schedule.assessments.length;

  return (
    <div className="assessment-tracker">
      <div className="assessment-tracker-header">
        <div>
          <h3>Assessment Checklist: {schedule.label}</h3>
          <p className="assessment-description">{schedule.description}</p>
        </div>
        <div className="assessment-progress-ring">
          <span className="ring-count">{completedCount}/{totalCount}</span>
        </div>
      </div>

      <div className="assessment-progress-bar-wrap">
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }}
          />
        </div>
      </div>

      <div className="assessment-list">
        {schedule.assessments.map(assessment => {
          const state = getAssessmentState(assessment.id);
          const isExpanded = expandedId === assessment.id;
          const hasScores = Object.values(state.scores || {}).some(v => v !== '' && v !== undefined);

          return (
            <div
              key={assessment.id}
              className={`assessment-item ${state.completed ? 'assessment-done' : ''}`}
            >
              <div className="assessment-item-header">
                <button
                  className={`assessment-check ${state.completed ? 'checked' : ''}`}
                  onClick={() => toggleComplete(assessment.id)}
                  title={state.completed ? 'Mark incomplete' : 'Mark complete'}
                >
                  {state.completed ? '\u2713' : ''}
                </button>
                <div className="assessment-item-info" onClick={() => setExpandedId(isExpanded ? null : assessment.id)}>
                  <span className="assessment-name">{assessment.name}</span>
                  <span className="assessment-day-hint">Suggested: {assessment.day}</span>
                </div>
                <div className="assessment-item-badges">
                  {hasScores && <span className="score-badge">Scored</span>}
                  {state.completedDate && (
                    <span className="date-badge">{state.completedDate}</span>
                  )}
                </div>
                <button
                  className="assessment-expand-btn"
                  onClick={() => setExpandedId(isExpanded ? null : assessment.id)}
                >
                  {isExpanded ? '\u25B2' : '\u25BC'}
                </button>
              </div>

              {isExpanded && (
                <div className="assessment-detail">
                  {assessment.description && (
                    <p className="assessment-detail-desc">{assessment.description}</p>
                  )}

                  <div className="score-fields">
                    <h4>Scores</h4>
                    {assessment.scoreFields.map(field => (
                      <div key={field.key} className="score-field-row">
                        <label>{field.label}</label>
                        <input
                          type={field.type}
                          value={state.scores?.[field.key] ?? ''}
                          onChange={e => updateScore(assessment.id, field.key, e.target.value)}
                          placeholder={field.type === 'number' ? '0' : 'Enter value...'}
                          className="score-input"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="assessment-notes-field">
                    <h4>Notes</h4>
                    <textarea
                      className="assessment-notes-textarea"
                      value={state.notes || ''}
                      onChange={e => updateAssessmentNotes(assessment.id, e.target.value)}
                      placeholder="Observations, behaviors during assessment, comparison to prior scores..."
                      rows={3}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {completedCount === totalCount && totalCount > 0 && (
        <div className="assessment-complete-banner">
          All assessments complete for Week {weekNumber}! Compare to prior data points.
        </div>
      )}
    </div>
  );
}
