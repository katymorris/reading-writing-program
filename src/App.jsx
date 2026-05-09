import { useState } from 'react';
import { useFileStorage } from './hooks/useFileStorage';
import Sidebar from './components/Sidebar';
import WeekOverview from './components/WeekOverview';
import DayView from './components/DayView';
import CsvManager from './components/CsvManager';
import FileStatus from './components/FileStatus';
import DisplaySettings from './components/DisplaySettings';
import './App.css';

function App() {
  const [currentWeek, setCurrentWeek] = useState(1);
  const [currentDay, setCurrentDay] = useState(null);
  const [showCsvManager, setShowCsvManager] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const storage = useFileStorage();

  function handleSelect(week, day) {
    setCurrentWeek(week);
    setCurrentDay(day);
  }

  function handleSelectDay(day) {
    setCurrentDay(day);
  }

  // Show loading/error screen while connecting to backend
  if (!storage.isConnected) {
    return (
      <div className="file-connect-screen">
        <div className="file-connect-card">
          <h1>Home Reading & Writing Program</h1>
          <p className="connect-subtitle">
            45 min/day &middot; 4 days/week &middot; 48 weeks<br />
            Structured Literacy for dyslexia, CAS, ADHD, and 2e learners
          </p>
          {storage.error ? (
            <div className="connect-error">
              <p>{storage.error}</p>
              <p className="connect-hint">
                Open a terminal and run:<br />
                <code>node server.js</code><br />
                Then refresh this page.
              </p>
              <button className="btn-primary btn-lg" onClick={() => window.location.reload()}>
                Retry Connection
              </button>
            </div>
          ) : (
            <p className="connect-loading">Connecting to server...</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`app ${sidebarOpen ? '' : 'sidebar-collapsed'}`}>
      <header className="app-header">
        <button className="menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
          &#9776;
        </button>
        <h1 className="app-title">Home Reading & Writing Program</h1>
        <div className="header-meta">
          <FileStatus
            lastSaved={storage.lastSaved}
            saving={storage.saving}
            error={storage.error}
          />
          <DisplaySettings />
          <button className="btn-header" onClick={() => setShowCsvManager(true)}>
            Data
          </button>
        </div>
      </header>

      <div className="app-body">
        {sidebarOpen && (
          <Sidebar
            currentWeek={currentWeek}
            currentDay={currentDay}
            onSelect={handleSelect}
            taskData={storage.tasks}
            notesData={storage.notes}
          />
        )}

        {currentDay ? (
          <DayView
            weekNumber={currentWeek}
            day={currentDay}
            taskData={storage.tasks}
            onUpdateTasks={storage.updateTasks}
            notes={storage.notes}
            onSaveNotes={storage.updateNotes}
            progress={storage.progress}
            onAddProgress={storage.addProgress}
            dayPlans={storage.dayPlans}
            onUpdateDayPlan={storage.updateDayPlan}
            assessmentData={storage.assessments}
            onUpdateAssessments={storage.updateAssessments}
          />
        ) : (
          <WeekOverview
            weekNumber={currentWeek}
            onSelectDay={handleSelectDay}
          />
        )}
      </div>

      {showCsvManager && (
        <CsvManager
          notes={storage.notes}
          tasks={storage.tasks}
          progress={storage.progress}
          onImportNotes={(imported) => storage.setAllNotes({ ...storage.notes, ...imported })}
          onImportTasks={(imported) => storage.setAllTasks({ ...storage.tasks, ...imported })}
          onImportProgress={(imported) => storage.setAllProgress([...storage.progress, ...imported])}
          onClose={() => setShowCsvManager(false)}
        />
      )}
    </div>
  );
}

export default App;
