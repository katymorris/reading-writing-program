import { useState, useCallback, useRef, useEffect } from 'react';

const API = 'http://localhost:3001/api';

const DEFAULT_DATA = {
  notes: {},
  tasks: {},
  progress: [],
  dayPlans: {},
  assessments: {},
};

export function useFileStorage() {
  const [data, setData] = useState(DEFAULT_DATA);
  const [connected, setConnected] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  // Load data on mount
  useEffect(() => {
    fetch(`${API}/data`)
      .then(res => res.json())
      .then(loaded => {
        setData({
          notes: loaded.notes || {},
          tasks: loaded.tasks || {},
          progress: loaded.progress || [],
          dayPlans: loaded.dayPlans || {},
          assessments: loaded.assessments || {},
        });
        setConnected(true);
        setLastSaved(new Date().toISOString());
      })
      .catch(err => {
        console.warn('Could not connect to server:', err);
        setError('Cannot connect to server. Make sure to run: node server.js');
      });
  }, []);

  // Helper to PATCH a single field to the server
  async function patchField(endpoint, body) {
    setSaving(true);
    try {
      const res = await fetch(`${API}/${endpoint}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error('Save failed');
      setLastSaved(new Date().toISOString());
      setError(null);
    } catch (err) {
      console.warn('Save error:', err);
      setError('Failed to save. Is the server running?');
    } finally {
      setSaving(false);
    }
  }

  async function postField(endpoint, body) {
    setSaving(true);
    try {
      const res = await fetch(`${API}/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error('Save failed');
      setLastSaved(new Date().toISOString());
      setError(null);
    } catch (err) {
      console.warn('Save error:', err);
      setError('Failed to save. Is the server running?');
    } finally {
      setSaving(false);
    }
  }

  const updateNotes = useCallback((key, note) => {
    setData(prev => ({
      ...prev,
      notes: { ...prev.notes, [key]: note },
    }));
    patchField(`notes/${encodeURIComponent(key)}`, note);
  }, []);

  const updateTasks = useCallback((key, tasks) => {
    setData(prev => ({
      ...prev,
      tasks: { ...prev.tasks, [key]: tasks },
    }));
    patchField(`tasks/${encodeURIComponent(key)}`, tasks);
  }, []);

  const updateDayPlan = useCallback((key, plan) => {
    setData(prev => ({
      ...prev,
      dayPlans: { ...prev.dayPlans, [key]: plan },
    }));
    patchField(`dayplans/${encodeURIComponent(key)}`, plan);
  }, []);

  const updateAssessments = useCallback((key, assessmentData) => {
    setData(prev => ({
      ...prev,
      assessments: { ...prev.assessments, [key]: assessmentData },
    }));
    patchField(`assessments/${encodeURIComponent(key)}`, assessmentData);
  }, []);

  const addProgress = useCallback((entry) => {
    setData(prev => ({
      ...prev,
      progress: [...prev.progress, entry],
    }));
    postField('progress', entry);
  }, []);

  // Bulk import (merges with existing)
  const importData = useCallback(async (imported) => {
    setData(prev => ({
      notes: { ...prev.notes, ...(imported.notes || {}) },
      tasks: { ...prev.tasks, ...(imported.tasks || {}) },
      progress: [...prev.progress, ...(imported.progress || [])],
      dayPlans: { ...prev.dayPlans, ...(imported.dayPlans || {}) },
      assessments: { ...prev.assessments, ...(imported.assessments || {}) },
    }));
    setSaving(true);
    try {
      const res = await fetch(`${API}/data`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(imported),
      });
      if (!res.ok) throw new Error('Import failed');
      setLastSaved(new Date().toISOString());
    } catch (err) {
      setError('Failed to import. Is the server running?');
    } finally {
      setSaving(false);
    }
  }, []);

  const setAllNotes = useCallback(async (notes) => {
    setData(prev => ({ ...prev, notes }));
    setSaving(true);
    try {
      const current = await fetch(`${API}/data`).then(r => r.json());
      current.notes = notes;
      await fetch(`${API}/data`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(current),
      });
      setLastSaved(new Date().toISOString());
    } catch (err) {
      setError('Failed to save.');
    } finally {
      setSaving(false);
    }
  }, []);

  const setAllTasks = useCallback(async (tasks) => {
    setData(prev => ({ ...prev, tasks }));
    setSaving(true);
    try {
      const current = await fetch(`${API}/data`).then(r => r.json());
      current.tasks = tasks;
      await fetch(`${API}/data`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(current),
      });
      setLastSaved(new Date().toISOString());
    } catch (err) {
      setError('Failed to save.');
    } finally {
      setSaving(false);
    }
  }, []);

  const setAllProgress = useCallback(async (progress) => {
    setData(prev => ({ ...prev, progress }));
    setSaving(true);
    try {
      const current = await fetch(`${API}/data`).then(r => r.json());
      current.progress = progress;
      await fetch(`${API}/data`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(current),
      });
      setLastSaved(new Date().toISOString());
    } catch (err) {
      setError('Failed to save.');
    } finally {
      setSaving(false);
    }
  }, []);

  return {
    notes: data.notes,
    tasks: data.tasks,
    progress: data.progress,
    dayPlans: data.dayPlans,
    assessments: data.assessments,
    lastSaved,
    saving,
    error,
    isConnected: connected,
    updateNotes,
    updateTasks,
    updateDayPlan,
    updateAssessments,
    addProgress,
    importData,
    setAllNotes,
    setAllTasks,
    setAllProgress,
  };
}
