'use client';

import { useEffect, useState } from 'react';
import { api } from '../lib/api';

const statuses = ['new', 'investigating', 'solved'];
const storageKey = 'case-notes-workspace-v1';

function NoteForm({ editing, busy, onSave, onCancel }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('new');
  const [validation, setValidation] = useState('');

  useEffect(() => {
    setTitle(editing?.title ?? '');
    setDescription(editing?.description ?? '');
    setStatus(editing?.status ?? 'new');
    setValidation('');
  }, [editing]);

  async function handleSubmit(event) {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) {
      setValidation('A case title is required.');
      return;
    }
    setValidation('');
    const saved = await onSave({ title: cleanTitle, description: description.trim(), status });
    if (saved && !editing) {
      setTitle('');
      setDescription('');
      setStatus('new');
    }
  }

  return (
    <section className="panel form-panel" id="new-case" aria-labelledby="form-heading">
      <div className="eyebrow">{editing ? 'Editing case' : 'New case'}</div>
      <h2 id="form-heading">{editing ? 'Edit case' : 'Open a new case'}</h2>
      <p className="muted">Keep the important details in one place.</p>
      <form onSubmit={handleSubmit} noValidate>
        <label htmlFor="title">Case title</label>
        <input id="title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="The missing letter" aria-invalid={!!validation} aria-describedby={validation ? 'title-error' : undefined} />
        {validation && <p className="field-error" id="title-error" role="alert">{validation}</p>}
        <label htmlFor="description">Description</label>
        <textarea id="description" rows={6} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="What do you know so far?" />
        <label htmlFor="status">Status</label>
        <select id="status" value={status} onChange={(event) => setStatus(event.target.value)}>
          {statuses.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <div className="form-actions">
          <button type="submit" disabled={busy}>{busy ? 'Saving...' : editing ? 'Save changes' : 'Add note'}</button>
          {editing && <button className="secondary" type="button" onClick={onCancel} disabled={busy}>Cancel</button>}
        </div>
      </form>
    </section>
  );
}

function NoteCard({ note, busy, onEdit, onDelete }) {
  return (
    <article className="note-card">
      <div className="card-top"><span className="case-number">CASE #{note.id.slice(0, 8).toUpperCase()}</span><span className={`badge ${note.status}`}>{note.status}</span></div>
      <h3>{note.title}</h3>
      <p className="description">{note.description || 'No details recorded yet.'}</p>
      <div className="card-footer">
        <time dateTime={note.created_at}>{new Date(note.created_at).toLocaleDateString()}</time>
        <div className="card-actions">
          <button type="button" className="text-button" onClick={() => onEdit(note)} disabled={busy} aria-label={`Edit ${note.title}`}>Edit</button>
          <button type="button" className="text-button danger" onClick={() => onDelete(note)} disabled={busy} aria-label={`Delete ${note.title}`}>Delete</button>
        </div>
      </div>
    </article>
  );
}

function ChatPanel({ workspaceKey, messages, setMessages }) {
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function send(event) {
    event.preventDefault();
    const message = draft.trim();
    if (!message || !workspaceKey || busy) return;
    setBusy(true);
    setError('');
    try {
      const reply = await api.sendMessage(workspaceKey, message);
      setMessages((current) => [...current, reply.user, reply.assistant]);
      setDraft('');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function clear() {
    if (!window.confirm('Delete this workspace\'s chat history? This cannot be undone.')) return;
    setBusy(true);
    setError('');
    try {
      await api.clearMessages(workspaceKey);
      setMessages([]);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  function download() {
    const blob = new Blob([JSON.stringify(messages, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'case-notes-chat.json';
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="panel chat-panel" id="assistant" aria-labelledby="chat-heading">
      <div className="chat-heading">
        <div><div className="eyebrow">Assistant</div><h2 id="chat-heading">Work through a case</h2></div>
        <div className="chat-actions">
          <button className="text-button" type="button" onClick={download} disabled={!messages.length}>Export</button>
          <button className="text-button danger" type="button" onClick={clear} disabled={!messages.length || busy}>Clear</button>
        </div>
      </div>
      <p className="muted">Ask about your saved case notes or work through new clues. Chat history stays in this browser workspace.</p>
      <div className="chat-messages" role="log" aria-live="polite" aria-label="Chat history">
        {messages.length === 0 ? <p className="state-message">Ask a question about your saved cases to begin.</p> : messages.map((item) => (
          <div className={`chat-message ${item.role}`} key={item.id}>
            <span>{item.role === 'user' ? 'You' : 'Assistant'}</span>
            <p>{item.content}</p>
          </div>
        ))}
        {busy && <p className="chat-thinking" role="status">Assistant is thinking...</p>}
      </div>
      {error && <p className="api-error" role="alert">{error}</p>}
      <form onSubmit={send} className="chat-form">
        <label htmlFor="chat-draft">Your message</label>
        <textarea id="chat-draft" rows={3} maxLength={2000} value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Help me organize these clues..." />
        <button type="submit" disabled={!draft.trim() || busy || !workspaceKey}>{busy ? 'Sending...' : 'Send message'}</button>
      </form>
    </section>
  );
}

export default function Home() {
  const [workspaceKey, setWorkspaceKey] = useState('');
  const [notes, setNotes] = useState([]);
  const [messages, setMessages] = useState([]);
  const [filter, setFilter] = useState('all');
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let key = localStorage.getItem(storageKey);
    if (!key) {
      key = crypto.randomUUID();
      localStorage.setItem(storageKey, key);
    }
    setWorkspaceKey(key);
  }, []);

  useEffect(() => {
    if (!workspaceKey) return;
    let active = true;
    Promise.all([api.listNotes(workspaceKey), api.listMessages(workspaceKey)])
      .then(([loadedNotes, loadedMessages]) => {
        if (active) { setNotes(loadedNotes); setMessages(loadedMessages); setError(''); }
      })
      .catch((err) => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [workspaceKey]);

  async function saveNote(input) {
    setBusy(true);
    setError('');
    try {
      if (editing) {
        const updated = await api.updateNote(workspaceKey, editing.id, input);
        setNotes((current) => current.map((note) => note.id === updated.id ? updated : note));
        setEditing(null);
      } else {
        const created = await api.createNote(workspaceKey, input);
        setNotes((current) => [created, ...current]);
      }
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function deleteNote(note) {
    if (!window.confirm(`Delete "${note.title}"? This cannot be undone.`)) return;
    setBusy(true);
    setError('');
    try {
      await api.deleteNote(workspaceKey, note.id);
      setNotes((current) => current.filter((item) => item.id !== note.id));
      if (editing?.id === note.id) setEditing(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  const visibleNotes = notes.filter((note) => filter === 'all' || note.status === filter);

  return (
    <main className="app-shell">
      <aside className="sidebar" aria-label="Workspace navigation">
        <a className="brand" href="#top" aria-label="Case Notes home"><span className="brand-mark" aria-hidden="true">C</span><span>Case Notes</span></a>
        <div className="sidebar-group">
          <span className="sidebar-label">Workspace</span>
          <a className="nav-link current" href="#cases">Case files</a>
          <a className="nav-link" href="#new-case">New case</a>
          <a className="nav-link" href="#assistant">Assistant</a>
        </div>
        <div className="sidebar-foot"><span className="workspace-dot" aria-hidden="true" />Private to this browser</div>
      </aside>
      <div className="app-frame" id="top">
        <div className="page-bar">
          <div className="breadcrumb"><span>Workspace</span><span className="crumb-separator" aria-hidden="true">&rsaquo;</span><h1>Case files</h1></div>
          <a className="page-action" href="#new-case">New case</a>
        </div>
        <div className="page-content">
          <div className="overview">
            <div className="overview-copy"><span className="eyebrow">Your detective desk</span><h2>Keep every clue in view.</h2><p>Capture case details, track progress, and work through ideas with your assistant.</p></div>
            <div className="stats" aria-label="Case counts">
              <div><strong>{notes.length}</strong><span>Total cases</span></div>
              <div><strong>{notes.filter((note) => note.status === 'investigating').length}</strong><span>Investigating</span></div>
              <div><strong>{notes.filter((note) => note.status === 'solved').length}</strong><span>Solved</span></div>
            </div>
          </div>
          <p className="workspace-notice"><span className="workspace-dot" aria-hidden="true" />Notes and chat belong to this browser. Clearing site data removes access to this workspace.</p>
          {error && <div className="api-error" role="alert">{error}</div>}
          {loading ? <div className="loading-grid" role="status" aria-label="Loading workspace"><div className="loading-card" /><div className="loading-card" /></div> : (
            <>
              <div className="workspace">
                <NoteForm editing={editing} busy={busy} onSave={saveNote} onCancel={() => setEditing(null)} />
                <section className="notes-panel" id="cases" aria-labelledby="notes-heading">
                  <div className="notes-heading"><div><div className="eyebrow">Your workspace</div><h2 id="notes-heading">Case files</h2></div><span className="result-count">{visibleNotes.length} shown</span></div>
                  <div className="filters" aria-label="Filter by status">
                    {['all', ...statuses].map((item) => <button key={item} type="button" className={filter === item ? 'active' : ''} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</button>)}
                  </div>
                  {visibleNotes.length === 0 ? <div className="state-message"><h3>{notes.length === 0 ? 'Your first case starts here' : 'No matching cases'}</h3><p>{notes.length === 0 ? 'Add a case to begin collecting details.' : 'Choose another status to see more cases.'}</p>{notes.length === 0 ? <a href="#new-case">Open a case</a> : <button type="button" onClick={() => setFilter('all')}>Show all cases</button>}</div> : <div className="note-grid">{visibleNotes.map((note) => <NoteCard key={note.id} note={note} busy={busy} onEdit={setEditing} onDelete={deleteNote} />)}</div>}
                </section>
              </div>
              <ChatPanel workspaceKey={workspaceKey} messages={messages} setMessages={setMessages} />
            </>
          )}
          <footer>Case Notes &middot; Your browser workspace</footer>
        </div>
      </div>
      <nav className="mobile-nav" aria-label="Mobile navigation"><a href="#cases">Cases</a><a href="#new-case">New case</a><a href="#assistant">Assistant</a></nav>
    </main>
  );
}
