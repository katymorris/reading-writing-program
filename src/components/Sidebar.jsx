import { phases, getWeeksForPhase } from '../data/curriculum';

export default function Sidebar({ currentWeek, currentDay, onSelect, taskData, notesData }) {
  function getWeekStatus(weekNum) {
    let totalTasks = 0;
    let completedTasks = 0;
    const days = ['monday', 'tuesday', 'thursday', 'friday'];
    for (const day of days) {
      const key = `${weekNum}-${day}`;
      const dayTasks = taskData[key];
      if (dayTasks) {
        totalTasks += dayTasks.length;
        completedTasks += dayTasks.filter(t => t.completed || t.skipped).length;
      }
    }
    if (totalTasks === 0) return 'not-started';
    if (completedTasks === totalTasks) return 'complete';
    if (completedTasks > 0) return 'in-progress';
    return 'not-started';
  }

  function getDayStatus(weekNum, day) {
    const key = `${weekNum}-${day}`;
    const dayTasks = taskData[key];
    const hasNotes = notesData[key]?.text?.trim();
    if (!dayTasks || dayTasks.length === 0) {
      return hasNotes ? 'has-notes' : 'not-started';
    }
    const completed = dayTasks.filter(t => t.completed || t.skipped).length;
    if (completed === dayTasks.length) return 'complete';
    if (completed > 0) return 'in-progress';
    return hasNotes ? 'has-notes' : 'not-started';
  }

  const statusDot = (status) => {
    const colors = {
      'complete': '#22c55e',
      'in-progress': '#f59e0b',
      'has-notes': '#3b82f6',
      'not-started': 'transparent',
    };
    return (
      <span
        className="status-dot"
        style={{
          backgroundColor: colors[status] || 'transparent',
          border: status === 'not-started' ? '1px solid #d1d5db' : 'none',
        }}
      />
    );
  };

  const dayLabels = {
    monday: 'Mon',
    tuesday: 'Tue',
    wednesday: 'Wed',
    thursday: 'Thu',
    friday: 'Fri',
  };

  return (
    <nav className="sidebar">
      <div className="sidebar-header">
        <h2>Reading Program</h2>
        <p className="sidebar-subtitle">48-Week Scope & Sequence</p>
      </div>
      <div className="sidebar-content">
        {phases.map(phase => (
          <div key={phase.id} className="phase-group">
            <div className="phase-label">{phase.name}</div>
            {getWeeksForPhase(phase.id).map(week => {
              const isCurrentWeek = currentWeek === week.week;
              const weekStatus = getWeekStatus(week.week);
              return (
                <div key={week.week} className={`week-item ${isCurrentWeek ? 'active-week' : ''}`}>
                  <div
                    className="week-header-nav"
                    onClick={() => onSelect(week.week, null)}
                  >
                    {statusDot(weekStatus)}
                    <span className="week-num">Wk {week.week}</span>
                    <span className="week-title-short" title={week.title}>
                      {week.title.length > 22 ? week.title.substring(0, 22) + '...' : week.title}
                    </span>
                    {week.isAssessmentWeek && <span className="assessment-badge">A</span>}
                  </div>
                  {isCurrentWeek && (
                    <div className="day-list">
                      {['monday', 'tuesday', 'wednesday', 'thursday', 'friday'].map(day => {
                        const dayStatus = getDayStatus(week.week, day);
                        const isCurrentDay = currentDay === day;
                        return (
                          <div
                            key={day}
                            className={`day-item ${isCurrentDay ? 'active-day' : ''} ${day === 'wednesday' ? 'off-day' : ''}`}
                            onClick={() => onSelect(week.week, day)}
                          >
                            {statusDot(dayStatus)}
                            <span>{dayLabels[day]}</span>
                            {day === 'wednesday' && <span className="off-label">off</span>}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </nav>
  );
}
