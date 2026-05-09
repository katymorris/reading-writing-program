import { useState } from 'react';
import { getWeekContext } from '../utils/weekContext';

// Map each day to the day names that should be HIDDEN in descriptions
const OTHER_DAYS = {
  monday: ['FRIDAY', 'TUESDAY', 'THURSDAY'],
  tuesday: ['THURSDAY', 'MONDAY', 'FRIDAY'],
  thursday: ['TUESDAY', 'MONDAY', 'FRIDAY'],
  friday: ['MONDAY', 'TUESDAY', 'THURSDAY'],
};

function filterDescriptionForDay(text, day) {
  if (!text || !day) return text;
  const lines = text.split('\n');
  const hideDays = OTHER_DAYS[day] || [];
  const result = [];
  let skipping = false;

  // Also replace the generic "DAY-SPECIFIC GAMES:" header with "TODAY'S GAME:"
  const dayLabel = day.charAt(0).toUpperCase() + day.slice(1);

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Check if this line starts a day-specific block we should HIDE
    const startsHiddenDay = hideDays.some(d => line.startsWith(`${d} —`) || line.startsWith(`${d} —`));
    // Check if this line starts a day-specific block we should SHOW
    const startsShownDay = !startsHiddenDay && /^(MONDAY|TUESDAY|THURSDAY|FRIDAY) (—|—)/.test(line);

    if (startsHiddenDay) {
      skipping = true;
      continue;
    }

    if (skipping) {
      // Stop skipping when we hit: another day header, a divider, or a non-day heading
      if (startsShownDay || /^---+$/.test(line) || /^(Other |PA-with|DETAILED|WHEN TO SET)/.test(line) || /^[A-Z][A-Z /\-—+()0-9]+:$/.test(line)) {
        skipping = false;
      } else {
        continue;
      }
    }

    // Replace the generic header
    if (line === 'DAY-SPECIFIC GAMES:') {
      result.push(`TODAY'S GAME (${dayLabel}):`);
      continue;
    }

    result.push(line);
  }

  return result.join('\n');
}

function formatDescription(text, day) {
  if (!text) return null;
  const filtered = filterDescriptionForDay(text, day);
  return filtered.split('\n').map((line, i) => {
    const trimmed = line;
    if (/^[A-Z][A-Z /\-—+()0-9]+:/.test(trimmed) || /^---+$/.test(trimmed)) {
      if (/^---+$/.test(trimmed)) return <hr key={i} className="desc-divider" />;
      return <p key={i} className="desc-heading">{trimmed}</p>;
    }
    if (trimmed === '') return <br key={i} />;
    return <p key={i} className="desc-line">{trimmed}</p>;
  });
}

export default function TaskList({ tasks, onUpdate, weekNumber, day, weekData }) {
  const [editingTask, setEditingTask] = useState(null);
  const [addingCustom, setAddingCustom] = useState(false);
  const [customLabel, setCustomLabel] = useState('');
  const [customDuration, setCustomDuration] = useState(5);
  const [expandedTask, setExpandedTask] = useState(null);

  const totalMinutes = tasks.reduce((sum, t) => sum + (t.duration || 0), 0);
  const completedMinutes = tasks
    .filter(t => t.completed || t.skipped)
    .reduce((sum, t) => sum + (t.duration || 0), 0);

  function toggleComplete(index) {
    const updated = [...tasks];
    updated[index] = { ...updated[index], completed: !updated[index].completed, skipped: false };
    onUpdate(updated);
  }

  function toggleSkip(index) {
    const updated = [...tasks];
    updated[index] = { ...updated[index], skipped: !updated[index].skipped, completed: false };
    onUpdate(updated);
  }

  function removeTask(index) {
    const updated = tasks.filter((_, i) => i !== index);
    onUpdate(updated);
  }

  function moveTask(index, direction) {
    if ((direction === -1 && index === 0) || (direction === 1 && index === tasks.length - 1)) return;
    const updated = [...tasks];
    const temp = updated[index];
    updated[index] = updated[index + direction];
    updated[index + direction] = temp;
    onUpdate(updated);
  }

  function updateTaskLabel(index, newLabel) {
    const updated = [...tasks];
    updated[index] = { ...updated[index], customLabel: newLabel };
    onUpdate(updated);
    setEditingTask(null);
  }

  function addCustomTask() {
    if (!customLabel.trim()) return;
    const newTask = {
      id: `custom-${Date.now()}`,
      label: customLabel.trim(),
      duration: customDuration,
      description: '',
      completed: false,
      skipped: false,
      isCustom: true,
    };
    onUpdate([...tasks, newTask]);
    setCustomLabel('');
    setCustomDuration(5);
    setAddingCustom(false);
  }

  function resetAll() {
    const updated = tasks.map(t => ({ ...t, completed: false, skipped: false }));
    onUpdate(updated);
  }

  const allDone = tasks.length > 0 && tasks.every(t => t.completed || t.skipped);

  return (
    <div className="task-list-container">
      <div className="task-list-header">
        <h3>Session Tasks</h3>
        <div className="task-progress">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: totalMinutes > 0 ? `${(completedMinutes / totalMinutes) * 100}%` : '0%' }}
            />
          </div>
          <span className="progress-text">{completedMinutes}/{totalMinutes} min</span>
        </div>
      </div>

      {allDone && (
        <div className="all-done-banner">
          Session complete! Great work today.
        </div>
      )}

      <div className="task-items">
        {tasks.map((task, index) => {
          const isExpanded = expandedTask === index;
          const hasDescription = !!task.description;
          return (
            <div
              key={task.id + '-' + index}
              className={`task-item ${task.completed ? 'task-completed' : ''} ${task.skipped ? 'task-skipped' : ''}`}
            >
              <div className="task-main">
                <button
                  className={`task-checkbox ${task.completed ? 'checked' : ''}`}
                  onClick={() => toggleComplete(index)}
                  title={task.completed ? 'Mark incomplete' : 'Mark complete'}
                >
                  {task.completed ? '\u2713' : ''}
                </button>
                <div className="task-info">
                  {editingTask === index ? (
                    <input
                      className="task-edit-input"
                      defaultValue={task.customLabel || task.label}
                      autoFocus
                      onBlur={(e) => updateTaskLabel(index, e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') updateTaskLabel(index, e.target.value);
                        if (e.key === 'Escape') setEditingTask(null);
                      }}
                    />
                  ) : (
                    <span
                      className="task-label"
                      onDoubleClick={() => setEditingTask(index)}
                      title="Double-click to edit"
                    >
                      {task.customLabel || task.label}
                    </span>
                  )}
                  <span className="task-duration">{task.duration} min</span>
                </div>
              </div>
              <div className="task-actions">
                {hasDescription && (
                  <button
                    className={`guide-btn ${isExpanded ? 'guide-open' : ''}`}
                    onClick={() => setExpandedTask(isExpanded ? null : index)}
                  >
                    {isExpanded ? 'Hide Instructions' : 'How To Do This'}
                  </button>
                )}
                <button
                  className={`skip-btn ${task.skipped ? 'skipped' : ''}`}
                  onClick={() => toggleSkip(index)}
                  title={task.skipped ? 'Unskip' : 'Skip this task'}
                >
                  {task.skipped ? 'Skipped' : 'Skip'}
                </button>
                <button className="move-btn" onClick={() => moveTask(index, -1)} title="Move up" disabled={index === 0}>{'\u2191'}</button>
                <button className="move-btn" onClick={() => moveTask(index, 1)} title="Move down" disabled={index === tasks.length - 1}>{'\u2193'}</button>
                {task.isCustom && (
                  <button className="remove-btn" onClick={() => removeTask(index)} title="Remove">&times;</button>
                )}
              </div>
              {isExpanded && task.description && (
                <div className="task-description-full">
                  {(() => {
                    const context = getWeekContext(task.id, weekData, day);
                    const fullText = context
                      ? context + '\n\n---\n\n' + task.description
                      : task.description;
                    return formatDescription(fullText, day);
                  })()}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="task-list-footer">
        {addingCustom ? (
          <div className="add-custom-form">
            <input
              type="text"
              placeholder="Task name..."
              value={customLabel}
              onChange={e => setCustomLabel(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') addCustomTask(); }}
              autoFocus
            />
            <input
              type="number"
              min="1"
              max="30"
              value={customDuration}
              onChange={e => setCustomDuration(parseInt(e.target.value) || 5)}
              style={{ width: '60px' }}
            />
            <span>min</span>
            <button className="btn-sm btn-primary" onClick={addCustomTask}>Add</button>
            <button className="btn-sm" onClick={() => setAddingCustom(false)}>Cancel</button>
          </div>
        ) : (
          <div className="task-footer-actions">
            <button className="btn-sm btn-outline" onClick={() => setAddingCustom(true)}>+ Add Task</button>
            <button className="btn-sm btn-outline" onClick={resetAll}>Reset All</button>
          </div>
        )}
      </div>
    </div>
  );
}
