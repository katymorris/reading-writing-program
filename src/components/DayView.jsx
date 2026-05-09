import { useState } from 'react';
import { getWeek } from '../data/curriculum';
import { getTasksForDay, getDayType, DAY_LABELS, fridayAddOn } from '../data/dayTemplates';
import TaskList from './TaskList';
import NotesEditor from './NotesEditor';
import ProgressEntry from './ProgressEntry';
import DayPlanEditor from './DayPlanEditor';
import AssessmentTracker from './AssessmentTracker';
import { getAssessmentSchedule } from '../data/assessments';
import { DayMaterials } from './MaterialsList';

export default function DayView({ weekNumber, day, taskData, onUpdateTasks, notes, onSaveNotes, progress, onAddProgress, dayPlans, onUpdateDayPlan, assessmentData, onUpdateAssessments }) {
  const week = getWeek(weekNumber);
  const dayType = getDayType(day);
  const noteKey = `${weekNumber}-${day}`;
  const planKey = `${weekNumber}-${day}`;
  const hasAssessments = !!getAssessmentSchedule(weekNumber);

  const [activeTab, setActiveTab] = useState(() => {
    // Default to assessments tab on assessment weeks
    return hasAssessments ? 'assessments' : 'tasks';
  });

  // Initialize tasks for this day if not yet in storage
  function getCurrentTasks() {
    const key = `${weekNumber}-${day}`;
    if (taskData[key]) return taskData[key];

    let templateTasks = getTasksForDay(day).map(t => ({
      ...t,
      completed: false,
      skipped: false,
      customLabel: '',
    }));

    if (day === 'friday') {
      templateTasks.push({
        ...fridayAddOn,
        completed: false,
        skipped: false,
        customLabel: '',
      });
    }

    return templateTasks;
  }

  function handleUpdateTasks(updated) {
    onUpdateTasks(`${weekNumber}-${day}`, updated);
  }

  function handleSaveDayPlan(plan) {
    onUpdateDayPlan(planKey, plan);
  }

  if (!week) return <div className="content-area"><p>Week not found.</p></div>;

  if (day === 'wednesday') {
    return (
      <div className="content-area">
        <div className="day-view">
          <div className="day-view-header">
            <div className="day-badge wednesday-badge">Wednesday</div>
            <h1>Week {weekNumber}: Off / Make-up Day</h1>
          </div>
          <div className="off-day-content">
            <p className="off-day-message">
              Wednesday is a scheduled off day for recovery and consolidation.
              Use it as a make-up day only if a Mon/Tue/Thu/Fri session was missed.
            </p>
            <div className="notes-section">
              <NotesEditor
                noteKey={noteKey}
                notes={notes}
                onSave={onSaveNotes}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  const tasks = getCurrentTasks();
  const isWritingDay = dayType.includes('Writing');

  return (
    <div className="content-area">
      <div className="day-view">
        <div className="day-view-header">
          <div className={`day-badge ${isWritingDay ? 'writing-badge' : 'reading-badge'}`}>
            {DAY_LABELS[day]}
          </div>
          <div>
            <h1>Week {weekNumber}: {week.title}</h1>
            <p className="day-type-label">{dayType} Day &middot; 45 minutes</p>
          </div>
        </div>

        {week.isAssessmentWeek && (
          <div className="assessment-banner">
            This is an assessment week. Use the Assessments tab to check off and score each probe.
          </div>
        )}

        <DayPlanEditor
          weekDefaults={week}
          dayPlan={dayPlans[planKey] || null}
          onSave={handleSaveDayPlan}
          isWritingDay={isWritingDay}
        />

        <DayMaterials week={week} day={day} />

        <div className="day-tabs">
          {hasAssessments && (
            <button
              className={`tab-btn tab-assessment ${activeTab === 'assessments' ? 'active' : ''}`}
              onClick={() => setActiveTab('assessments')}
            >
              Assessments
            </button>
          )}
          <button
            className={`tab-btn ${activeTab === 'tasks' ? 'active' : ''}`}
            onClick={() => setActiveTab('tasks')}
          >
            Tasks
          </button>
          <button
            className={`tab-btn ${activeTab === 'notes' ? 'active' : ''}`}
            onClick={() => setActiveTab('notes')}
          >
            Notes
          </button>
          <button
            className={`tab-btn ${activeTab === 'progress' ? 'active' : ''}`}
            onClick={() => setActiveTab('progress')}
          >
            Progress Data
          </button>
        </div>

        {activeTab === 'assessments' && hasAssessments && (
          <AssessmentTracker
            weekNumber={weekNumber}
            assessmentData={assessmentData}
            onUpdate={onUpdateAssessments}
          />
        )}

        {activeTab === 'tasks' && (
          <TaskList
            tasks={tasks}
            onUpdate={handleUpdateTasks}
            weekNumber={weekNumber}
            day={day}
            weekData={week}
          />
        )}

        {activeTab === 'notes' && (
          <NotesEditor
            noteKey={noteKey}
            notes={notes}
            onSave={onSaveNotes}
          />
        )}

        {activeTab === 'progress' && (
          <ProgressEntry
            weekNumber={weekNumber}
            day={day}
            progress={progress}
            onAdd={onAddProgress}
          />
        )}

        <div className="mastery-reminder">
          <strong>Master by Friday:</strong> {week.masterByFriday}
        </div>
      </div>
    </div>
  );
}
