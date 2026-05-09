import { useState, useEffect } from 'react';

export default function NotesEditor({ noteKey, notes, onSave }) {
  const existing = notes[noteKey] || { text: '', date: '' };
  const [text, setText] = useState(existing.text);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const existing = notes[noteKey] || { text: '' };
    setText(existing.text);
    setSaved(false);
  }, [noteKey, notes]);

  function handleSave() {
    onSave(noteKey, {
      text,
      date: new Date().toISOString().split('T')[0],
      lastModified: new Date().toISOString(),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  // Auto-save on blur
  function handleBlur() {
    if (text !== (notes[noteKey]?.text || '')) {
      handleSave();
    }
  }

  return (
    <div className="notes-editor">
      <div className="notes-header">
        <h3>Session Notes</h3>
        {existing.lastModified && (
          <span className="notes-timestamp">
            Last saved: {new Date(existing.lastModified).toLocaleString()}
          </span>
        )}
      </div>
      <textarea
        className="notes-textarea"
        value={text}
        onChange={e => setText(e.target.value)}
        onBlur={handleBlur}
        placeholder="Record observations, progress data, behavioral notes, errors to revisit, wins to celebrate..."
        rows={8}
      />
      <div className="notes-footer">
        <button className="btn-primary" onClick={handleSave}>
          {saved ? 'Saved!' : 'Save Notes'}
        </button>
        <div className="notes-prompts">
          <span className="prompt-label">Quick prompts:</span>
          {[
            'Mastered:',
            'Wobbly:',
            'Behavioral:',
            'Errors to revisit:',
            'Win to celebrate:',
            'WCPM:',
            'Spelling score:',
          ].map(prompt => (
            <button
              key={prompt}
              className="prompt-chip"
              onClick={() => setText(prev => prev + (prev ? '\n' : '') + prompt + ' ')}
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
