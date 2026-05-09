import { useRef } from 'react';
import {
  exportNotesToCsv,
  exportTasksToCsv,
  exportProgressToCsv,
  importNotesFromCsv,
  importTasksFromCsv,
  importProgressFromCsv,
  downloadCsv,
} from '../utils/csv';

export default function CsvManager({ notes, tasks, progress, onImportNotes, onImportTasks, onImportProgress, onClose }) {
  const fileInputRef = useRef(null);
  const importTypeRef = useRef('notes');

  function handleExport(type) {
    const date = new Date().toISOString().split('T')[0];
    switch (type) {
      case 'notes':
        downloadCsv(exportNotesToCsv(notes), `reading-program-notes-${date}.csv`);
        break;
      case 'tasks':
        downloadCsv(exportTasksToCsv(tasks), `reading-program-tasks-${date}.csv`);
        break;
      case 'progress':
        downloadCsv(exportProgressToCsv(progress), `reading-program-progress-${date}.csv`);
        break;
      case 'all': {
        downloadCsv(exportNotesToCsv(notes), `reading-program-notes-${date}.csv`);
        setTimeout(() => downloadCsv(exportTasksToCsv(tasks), `reading-program-tasks-${date}.csv`), 200);
        setTimeout(() => downloadCsv(exportProgressToCsv(progress), `reading-program-progress-${date}.csv`), 400);
        break;
      }
    }
  }

  function handleImportClick(type) {
    importTypeRef.current = type;
    fileInputRef.current.click();
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target.result;
      try {
        switch (importTypeRef.current) {
          case 'notes':
            onImportNotes(importNotesFromCsv(text));
            break;
          case 'tasks':
            onImportTasks(importTasksFromCsv(text));
            break;
          case 'progress':
            onImportProgress(importProgressFromCsv(text));
            break;
        }
        alert(`${importTypeRef.current} imported successfully!`);
      } catch (err) {
        alert(`Error importing file: ${err.message}`);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  return (
    <div className="csv-manager-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="csv-manager">
        <div className="csv-header">
          <h2>Data Manager</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>

        <div className="csv-section">
          <h3>Export Data (CSV)</h3>
          <p className="csv-description">Download your data as CSV files for backup or analysis in a spreadsheet.</p>
          <div className="csv-buttons">
            <button className="btn-primary" onClick={() => handleExport('notes')}>Export Notes</button>
            <button className="btn-primary" onClick={() => handleExport('tasks')}>Export Tasks</button>
            <button className="btn-primary" onClick={() => handleExport('progress')}>Export Progress</button>
            <button className="btn-accent" onClick={() => handleExport('all')}>Export All</button>
          </div>
        </div>

        <div className="csv-section">
          <h3>Import Data (CSV)</h3>
          <p className="csv-description">Import previously exported CSV files. This will merge with existing data.</p>
          <div className="csv-buttons">
            <button className="btn-outline" onClick={() => handleImportClick('notes')}>Import Notes</button>
            <button className="btn-outline" onClick={() => handleImportClick('tasks')}>Import Tasks</button>
            <button className="btn-outline" onClick={() => handleImportClick('progress')}>Import Progress</button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
        </div>

        <div className="csv-section">
          <h3>Data Summary</h3>
          <div className="data-summary">
            <div className="summary-stat">
              <span className="stat-value">{Object.keys(notes).filter(k => notes[k]?.text?.trim()).length}</span>
              <span className="stat-label">Days with notes</span>
            </div>
            <div className="summary-stat">
              <span className="stat-value">{Object.keys(tasks).length}</span>
              <span className="stat-label">Days with task data</span>
            </div>
            <div className="summary-stat">
              <span className="stat-value">{progress.length}</span>
              <span className="stat-label">Progress entries</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
