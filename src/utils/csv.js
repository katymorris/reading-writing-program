// CSV export/import utilities

export function exportNotesToCsv(notes) {
  const rows = [['Week', 'Day', 'Date', 'Notes', 'LastModified']];
  for (const [key, value] of Object.entries(notes)) {
    const [week, day] = key.split('-');
    rows.push([
      week,
      day,
      value.date || '',
      escapeCsvField(value.text || ''),
      value.lastModified || '',
    ]);
  }
  return rowsToCsv(rows);
}

export function exportTasksToCsv(tasks) {
  const rows = [['Week', 'Day', 'TaskId', 'Completed', 'Skipped', 'CustomLabel', 'Date']];
  for (const [key, dayTasks] of Object.entries(tasks)) {
    const [week, day] = key.split('-');
    for (const task of dayTasks) {
      rows.push([
        week,
        day,
        task.id,
        task.completed ? 'true' : 'false',
        task.skipped ? 'true' : 'false',
        escapeCsvField(task.customLabel || ''),
        task.date || '',
      ]);
    }
  }
  return rowsToCsv(rows);
}

export function exportProgressToCsv(progress) {
  const rows = [['Week', 'Date', 'Type', 'Value', 'Notes']];
  for (const entry of progress) {
    rows.push([
      entry.week,
      entry.date,
      entry.type,
      entry.value,
      escapeCsvField(entry.notes || ''),
    ]);
  }
  return rowsToCsv(rows);
}

export function exportAllDataToCsv(notes, tasks, progress) {
  return {
    notes: exportNotesToCsv(notes),
    tasks: exportTasksToCsv(tasks),
    progress: exportProgressToCsv(progress),
  };
}

export function parseCsv(text) {
  const lines = text.split('\n');
  const result = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) { i++; continue; }

    const row = [];
    let field = '';
    let inQuotes = false;
    let j = 0;
    let currentLine = lines[i];

    while (true) {
      if (j >= currentLine.length) {
        if (inQuotes && i + 1 < lines.length) {
          field += '\n';
          i++;
          currentLine = lines[i];
          j = 0;
          continue;
        }
        row.push(field);
        break;
      }

      const char = currentLine[j];

      if (inQuotes) {
        if (char === '"' && j + 1 < currentLine.length && currentLine[j + 1] === '"') {
          field += '"';
          j += 2;
        } else if (char === '"') {
          inQuotes = false;
          j++;
        } else {
          field += char;
          j++;
        }
      } else {
        if (char === '"') {
          inQuotes = true;
          j++;
        } else if (char === ',') {
          row.push(field);
          field = '';
          j++;
        } else {
          field += char;
          j++;
        }
      }
    }

    result.push(row);
    i++;
  }

  return result;
}

export function importNotesFromCsv(csvText) {
  const rows = parseCsv(csvText);
  if (rows.length < 2) return {};
  const notes = {};
  for (let i = 1; i < rows.length; i++) {
    const [week, day, date, text, lastModified] = rows[i];
    if (week && day) {
      notes[`${week}-${day}`] = { text: text || '', date: date || '', lastModified: lastModified || '' };
    }
  }
  return notes;
}

export function importTasksFromCsv(csvText) {
  const rows = parseCsv(csvText);
  if (rows.length < 2) return {};
  const tasks = {};
  for (let i = 1; i < rows.length; i++) {
    const [week, day, taskId, completed, skipped, customLabel, date] = rows[i];
    if (week && day && taskId) {
      const key = `${week}-${day}`;
      if (!tasks[key]) tasks[key] = [];
      tasks[key].push({
        id: taskId,
        completed: completed === 'true',
        skipped: skipped === 'true',
        customLabel: customLabel || '',
        date: date || '',
      });
    }
  }
  return tasks;
}

export function importProgressFromCsv(csvText) {
  const rows = parseCsv(csvText);
  if (rows.length < 2) return [];
  return rows.slice(1).filter(r => r.length >= 4).map(([week, date, type, value, notes]) => ({
    week: parseInt(week) || 0,
    date: date || '',
    type: type || '',
    value: value || '',
    notes: notes || '',
  }));
}

function escapeCsvField(field) {
  const str = String(field);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return '"' + str.replace(/"/g, '""') + '"';
  }
  return str;
}

function rowsToCsv(rows) {
  return rows.map(row => row.map(field => escapeCsvField(field)).join(',')).join('\n');
}

export function downloadCsv(content, filename) {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}
