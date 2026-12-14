'use client';

import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { getSupabase } from '../lib/supabase';

const statuses = ['new', 'investigating', 'solved'];

function AuthForm() {
  const [mode, setMode] = useState('signIn');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    setMessage('');
    try {
      const auth = getSupabase().auth;
      const response = mode === 'signUp'
        ? await auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin } })
        : await auth.signInWithPassword({ email, password });
      if (response.error) throw response.error;
      if (mode === 'signUp' && !response.data.session) {
        setMessage('Check your email for the confirmation link, then sign in.');
        setMode('signIn');
      }
    } catch (err) {
      setError(err.message || 'Could not sign in. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  function switchMode() {
    setMode(mode === 'signIn' ? 'signUp' : 'signIn');
    setError('');
    setMessage('');
  }

  return (
    <section className="panel auth-panel" aria-labelledby="auth-heading">
      <div className="eyebrow">YOUR PRIVATE ARCHIVE</div>
      <h2 id="auth-heading">{mode === 'signIn' ? 'Sign in' : 'Create an account'}</h2>
      <p className="muted">Your notes are visible only to your account.</p>
      {error && <p className="auth-error" role="alert">{error}</p>}
      {message && <p className="auth-message" role="status">{message}</p>}
      <form onSubmit={submit}>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
        <label htmlFor="password">Password</label>
        <input id="password" type="password" minLength={6} autoComplete={mode === 'signIn' ? 'current-password' : 'new-password'} required value={password} onChange={(event) => setPassword(event.target.value)} />
        <div className="form-actions"><button type="submit" disabled={busy}>{busy ? 'Please wait...' : mode === 'signIn' ? 'Sign in' : 'Create account'}</button></div>
      </form>
      <button type="button" className="auth-switch" onClick={switchMode} disabled={busy}>
        {mode === 'signIn' ? 'New here? Create an account' : 'Already have an account? Sign in'}
      </button>
    </section>
  );
}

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
    <section className="panel form-panel" aria-labelledby="form-heading">
      <div className="eyebrow">CASE FILE / {editing ? 'REVISION' : 'INTAKE'}</div>
      <h2 id="form-heading">{editing ? 'Edit case' : 'Open a new case'}</h2>
      <p className="muted">Record the details that matter.</p>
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

export default function Home() {
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [notes, setNotes] = useState([]);
  const [filter, setFilter] = useState('all');
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    let subscription;
    try {
      const supabase = getSupabase();
      subscription = supabase.auth.onAuthStateChange((_event, nextSession) => {
        if (active) setSession(nextSession);
      }).data.subscription;
      supabase.auth.getSession().then(({ data, error: sessionError }) => {
        if (!active) return;
        if (sessionError) setError(sessionError.message);
        setSession(data.session);
        setAuthLoading(false);
      }).catch((err) => {
        if (active) { setError(err.message); setAuthLoading(false); }
      });
    } catch (err) {
      setError(err.message);
      setAuthLoading(false);
    }
    return () => { active = false; subscription?.unsubscribe(); };
  }, []);

  const userId = session?.user.id;
  useEffect(() => {
    if (!userId) { setNotes([]); setEditing(null); setLoading(false); return; }
    let active = true;
    setLoading(true);
    api.listNotes().then((data) => { if (active) { setNotes(data); setError(''); } })
      .catch((err) => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [userId]);

  async function saveNote(input) {
    setBusy(true);
    setError('');
    try {
      if (editing) {
        const updated = await api.updateNote(editing.id, input);
        setNotes((current) => current.map((note) => note.id === updated.id ? updated : note));
        setEditing(null);
      } else {
        const created = await api.createNote(input, userId);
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
      await api.deleteNote(note.id);
      setNotes((current) => current.filter((item) => item.id !== note.id));
      if (editing?.id === note.id) setEditing(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function signOut() {
    const { error: signOutError } = await getSupabase().auth.signOut();
    if (signOutError) setError(signOutError.message);
  }

  const visibleNotes = notes.filter((note) => filter === 'all' || note.status === filter);

  return (
    <main className="shell">
      <header className="site-header">
        <div><div className="eyebrow">THE DETECTIVE'S DESK</div><h1>Case Notes<span className="title-mark">✦</span></h1><p>Every clue deserves a place.</p></div>
        {userId && <div className="account-tools"><span>{session.user.email}</span><button type="button" onClick={signOut}>Sign out</button></div>}
        {userId && <div className="stats" aria-label="Case counts">
          <div><strong>{notes.length}</strong><span>Total cases</span></div>
          <div><strong>{notes.filter((note) => note.status === 'investigating').length}</strong><span>Investigating</span></div>
          <div><strong>{notes.filter((note) => note.status === 'solved').length}</strong><span>Solved</span></div>
        </div>}
      </header>

      {authLoading ? <p className="state-message" role="status">Loading account...</p> : !userId ? (
        <>
          {error && <div className="api-error" role="alert">{error}</div>}
          <AuthForm />
        </>
      ) : (
        <>
          {error && <div className="api-error" role="alert">{error}</div>}
          <div className="workspace">
            <NoteForm editing={editing} busy={busy} onSave={saveNote} onCancel={() => setEditing(null)} />
            <section className="notes-panel" aria-labelledby="notes-heading">
              <div className="notes-heading"><div><div className="eyebrow">THE ARCHIVE</div><h2 id="notes-heading">Case files</h2></div><span className="result-count">{visibleNotes.length} shown</span></div>
              <div className="filters" aria-label="Filter by status">
                {['all', ...statuses].map((item) => <button key={item} type="button" className={filter === item ? 'active' : ''} onClick={() => setFilter(item)} aria-pressed={filter === item}>{item}</button>)}
              </div>
              {loading ? <p className="state-message" role="status">Loading case files...</p> : visibleNotes.length === 0 ? <p className="state-message">{notes.length === 0 ? 'No cases yet. Open your first case using the form.' : 'No cases match this filter.'}</p> : <div className="note-grid">{visibleNotes.map((note) => <NoteCard key={note.id} note={note} busy={busy} onEdit={setEditing} onDelete={deleteNote} />)}</div>}
            </section>
          </div>
        </>
      )}
      <footer>CASE NOTES · YOUR PRIVATE ARCHIVE</footer>
    </main>
  );
}