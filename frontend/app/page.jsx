"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  Bot, Check, CheckCircle2, ChevronRight, Clock3, Download, FilePlus2,
  FolderClosed, FolderSearch, LayoutDashboard, Menu, MessageSquareText,
  Plus, RefreshCw, Search, Send, ShieldCheck, Trash2, X
} from "lucide-react";
import { api } from "../lib/api";

const statuses = ["new", "investigating", "solved"];
const storageKey = "case-notes-workspace-v1";

function Brand({ inverse = false }) {
  return (
    <div className={"brand" + (inverse ? " brand-inverse" : "")}>
      <Image src="/brand-mark.svg" alt="" width={32} height={32} priority />
      <span>Case Notes</span>
    </div>
  );
}

function CaseForm({ editing, busy, error, onSave, onClose }) {
  const [title, setTitle] = useState(editing?.title ?? "");
  const [description, setDescription] = useState(editing?.description ?? "");
  const [status, setStatus] = useState(editing?.status ?? "new");
  const [validation, setValidation] = useState("");

  useEffect(() => {
    setTitle(editing?.title ?? "");
    setDescription(editing?.description ?? "");
    setStatus(editing?.status ?? "new");
    setValidation("");
  }, [editing]);

  async function submit(event) {
    event.preventDefault();
    if (!title.trim()) {
      setValidation("Enter a case title.");
      return;
    }
    setValidation("");
    await onSave({ title: title.trim(), description: description.trim(), status });
  }

  return (
    <div className="drawer-layer">
      <div className="drawer-backdrop" onClick={onClose} aria-hidden="true" />
      <aside className="case-drawer" role="dialog" aria-modal="true" aria-labelledby="form-heading">
        <div className="drawer-header">
          <div className="drawer-heading">
            <span className="drawer-icon"><FolderSearch size={20} aria-hidden="true" /></span>
            <div>
              <span className="eyebrow">Case workspace</span>
              <h2 id="form-heading">{editing ? "Edit case" : "New case"}</h2>
            </div>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close case editor"><X size={20} /></button>
        </div>
        <form className="case-form" onSubmit={submit} noValidate>
          <div className="drawer-body">
            <p className="form-intro">Record the details you know. You can update the case as the investigation develops.</p>
            <label htmlFor="title">Case title <span className="required">*</span></label>
            <input id="title" autoFocus value={title} onChange={(event) => setTitle(event.target.value)} placeholder="e.g. The missing letter" aria-invalid={!!validation} aria-describedby={validation ? "title-error" : undefined} />
            {validation && <p className="field-error" id="title-error" role="alert">{validation}</p>}
            <label htmlFor="description">Case notes</label>
            <textarea id="description" rows={9} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="People, places, timeline, observations..." />
            <p className="field-hint">The AI assistant can reference these notes when you ask about this case.</p>
            <label htmlFor="status">Status</label>
            <select id="status" value={status} onChange={(event) => setStatus(event.target.value)}>
              {statuses.map((item) => <option key={item} value={item}>{item === "new" ? "New" : item === "investigating" ? "Investigating" : "Solved"}</option>)}
            </select>
          </div>
          {error && <p className="drawer-error" role="alert">{error}</p>}
          <div className="drawer-footer">
            <button type="button" className="button button-secondary" onClick={onClose} disabled={busy}>Cancel</button>
            <button type="submit" className="button button-primary" disabled={busy}><Check size={16} aria-hidden="true" />{busy ? "Saving..." : editing ? "Save changes" : "Create case"}</button>
          </div>
        </form>
      </aside>
    </div>
  );
}

function StatusBadge({ status }) {
  return <span className={"status-badge status-" + status}><span className="status-dot" />{status === "new" ? "New" : status === "investigating" ? "Investigating" : "Solved"}</span>;
}

function ChatPanel({ workspaceKey, messages, setMessages, noteCount }) {
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function send(event) {
    event.preventDefault();
    const message = draft.trim();
    if (!message || !workspaceKey || busy) return;
    setBusy(true);
    setError("");
    try {
      const reply = await api.sendMessage(workspaceKey, message);
      setMessages((current) => [...current, reply.user, reply.assistant]);
      setDraft("");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function clear() {
    if (!window.confirm("Delete this workspace's chat history? This cannot be undone.")) return;
    setBusy(true);
    setError("");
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
    const blob = new Blob([JSON.stringify(messages, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "case-notes-chat.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="chat-workspace" aria-labelledby="chat-heading">
      <div className="chat-toolbar">
        <div><h2 id="chat-heading">Investigation assistant</h2><p>Ask questions, review leads, and turn notes into a clear report.</p></div>
        <div className="toolbar-actions">
          <button type="button" className="button button-secondary" onClick={download} disabled={!messages.length}><Download size={16} aria-hidden="true" />Export chat</button>
          <button type="button" className="button button-secondary" onClick={clear} disabled={!messages.length || busy}><Trash2 size={16} aria-hidden="true" />Clear chat</button>
        </div>
      </div>
      <div className="chat-context"><ShieldCheck size={18} aria-hidden="true" /><span>The assistant can use your {noteCount} saved {noteCount === 1 ? "case" : "cases"} in this browser workspace. Messages are stored with this workspace.</span></div>
      <div className="chat-messages" role="log" aria-live="polite" aria-label="Chat history">
        {messages.length === 0 ? (
          <div className="chat-empty">
            <span className="chat-empty-icon"><MessageSquareText size={24} aria-hidden="true" /></span>
            <h3>Start an investigation</h3>
            <p>Ask for a case summary, a timeline, or the unanswered questions in your notes.</p>
          </div>
        ) : messages.map((item) => (
          <div className={"chat-message " + item.role} key={item.id}>
            <span className="message-avatar">{item.role === "user" ? "You" : <Bot size={18} aria-label="Assistant" />}</span>
            <div className="message-content"><strong>{item.role === "user" ? "You" : "Case Notes assistant"}</strong><p>{item.content}</p></div>
          </div>
        ))}
        {busy && <div className="chat-thinking" role="status"><Bot size={18} aria-hidden="true" />Preparing report...</div>}
      </div>
      {error && <p className="api-error" role="alert">{error}</p>}
      <form onSubmit={send} className="chat-compose">
        <label htmlFor="chat-draft">Message the assistant</label>
        <div className="compose-row">
          <textarea id="chat-draft" rows={2} maxLength={2000} value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="What are the key leads in my cases?" />
          <button type="submit" className="button button-primary" disabled={!draft.trim() || busy || !workspaceKey}><Send size={17} aria-hidden="true" /><span>{busy ? "Sending..." : "Send"}</span></button>
        </div>
      </form>
    </section>
  );
}

export default function Home() {
  const [workspaceKey, setWorkspaceKey] = useState("");
  const [notes, setNotes] = useState([]);
  const [messages, setMessages] = useState([]);
  const [view, setView] = useState("cases");
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("newest");
  const [editing, setEditing] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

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
        if (active) { setNotes(loadedNotes); setMessages(loadedMessages); setError(""); }
      })
      .catch((err) => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [workspaceKey]);

  useEffect(() => {
    if (!drawerOpen) return;
    const closeOnEscape = (event) => { if (event.key === "Escape") setDrawerOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [drawerOpen]);

  async function refresh() {
    if (!workspaceKey || busy) return;
    setBusy(true);
    setError("");
    try {
      const [loadedNotes, loadedMessages] = await Promise.all([api.listNotes(workspaceKey), api.listMessages(workspaceKey)]);
      setNotes(loadedNotes);
      setMessages(loadedMessages);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function saveNote(input) {
    setBusy(true);
    setError("");
    try {
      if (editing) {
        const updated = await api.updateNote(workspaceKey, editing.id, input);
        setNotes((current) => current.map((note) => note.id === updated.id ? updated : note));
      } else {
        const created = await api.createNote(workspaceKey, input);
        setNotes((current) => [created, ...current]);
      }
      setEditing(null);
      setDrawerOpen(false);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function deleteNote(note) {
    if (!window.confirm('Delete "' + note.title + '"? This cannot be undone.')) return;
    setBusy(true);
    setError("");
    try {
      await api.deleteNote(workspaceKey, note.id);
      setNotes((current) => current.filter((item) => item.id !== note.id));
      if (editing?.id === note.id) { setEditing(null); setDrawerOpen(false); }
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  function newCase() { setError(""); setEditing(null); setDrawerOpen(true); setMenuOpen(false); }
  function editCase(note) { setError(""); setEditing(note); setDrawerOpen(true); }
  function navigate(nextView) { setView(nextView); setMenuOpen(false); setDrawerOpen(false); }

  const visibleNotes = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const result = notes.filter((note) =>
      (filter === "all" || note.status === filter) &&
      (!normalized || (note.title + " " + note.description).toLowerCase().includes(normalized))
    );
    result.sort((a, b) => sort === "oldest"
      ? new Date(a.created_at) - new Date(b.created_at)
      : new Date(b.created_at) - new Date(a.created_at));
    return result;
  }, [notes, filter, query, sort]);

  function exportCases() {
    const safe = (value) => {
      const text = String(value ?? "");
      const guarded = /^[=+@-]/.test(text) ? "'" + text : text;
      return '"' + guarded.replaceAll('"', '""') + '"';
    };
    const rows = [["Case ID", "Title", "Status", "Created", "Notes"], ...visibleNotes.map((note) => [note.id, note.title, note.status, note.created_at, note.description])];
    const csv = rows.map((row) => row.map(safe).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "case-notes.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="portal">
      <header className="topbar">
        <button type="button" className="top-icon mobile-menu-button" onClick={() => setMenuOpen(true)} aria-label="Open navigation"><Menu size={20} /></button>
        <Brand inverse />
        <div className="top-search"><Search size={17} aria-hidden="true" /><input aria-label="Search all cases" placeholder="Search cases" value={query} onChange={(event) => { setQuery(event.target.value); setView("cases"); }} /></div>
        <div className="topbar-end">
          <button type="button" className="top-assistant" onClick={() => navigate("assistant")}><Bot size={17} aria-hidden="true" />AI assistant</button>
          <span className="topbar-divider" />
          <span className="avatar" aria-label="Browser workspace">W</span>
        </div>
      </header>

      <div className="portal-body">
        {menuOpen && <button type="button" className="sidebar-scrim" onClick={() => setMenuOpen(false)} aria-label="Close navigation" />}
        <aside className={"sidebar" + (menuOpen ? " sidebar-open" : "")} aria-label="Main navigation">
          <div className="sidebar-head"><Brand /><button type="button" className="icon-button sidebar-close" onClick={() => setMenuOpen(false)} aria-label="Close navigation"><X size={19} /></button></div>
          <div className="sidebar-section-label">Workspace</div>
          <nav className="sidebar-links">
            <button type="button" className={"nav-link" + (view === "cases" ? " active" : "")} onClick={() => navigate("cases")}><FolderClosed size={18} aria-hidden="true" />Case files<span className="nav-count">{notes.length}</span></button>
            <button type="button" className={"nav-link" + (view === "assistant" ? " active" : "")} onClick={() => navigate("assistant")}><MessageSquareText size={18} aria-hidden="true" />AI assistant</button>
            <button type="button" className="nav-link" onClick={newCase}><FilePlus2 size={18} aria-hidden="true" />New case</button>
          </nav>
          <div className="sidebar-bottom">
            <ShieldCheck size={18} aria-hidden="true" />
            <div><strong>Browser workspace</strong><span>Your cases and chat are separate from other visitors.</span></div>
          </div>
        </aside>

        <main className="main-area">
          <div className="breadcrumb"><span>Home</span><ChevronRight size={14} aria-hidden="true" /><strong>{view === "cases" ? "Case files" : "AI assistant"}</strong></div>
          <div className="page-heading">
            <div className="page-title-wrap">
              <span className="page-icon">{view === "cases" ? <FolderSearch size={23} aria-hidden="true" /> : <Bot size={23} aria-hidden="true" />}</span>
              <div><h1>{view === "cases" ? "Case files" : "AI assistant"}</h1><p>{view === "cases" ? "A clear view of every lead, note, and outcome." : "Investigative help informed by your saved case notes."}</p></div>
            </div>
            {view === "cases" && <button type="button" className="button button-primary new-case-button" onClick={newCase}><Plus size={17} aria-hidden="true" />Create case</button>}
          </div>

          {error && <div className="api-error" role="alert">{error} <button type="button" onClick={refresh}>Try again</button></div>}

          {view === "cases" ? (
            <>
              <div className="summary-strip" aria-label="Case summary">
                <div className="summary-item"><span className="summary-icon blue"><LayoutDashboard size={18} aria-hidden="true" /></span><div><strong>{notes.length}</strong><span>Total cases</span></div></div>
                <div className="summary-item"><span className="summary-icon amber"><Clock3 size={18} aria-hidden="true" /></span><div><strong>{notes.filter((note) => note.status === "investigating").length}</strong><span>Investigating</span></div></div>
                <div className="summary-item"><span className="summary-icon green"><CheckCircle2 size={18} aria-hidden="true" /></span><div><strong>{notes.filter((note) => note.status === "solved").length}</strong><span>Solved</span></div></div>
              </div>

              <section className="cases-section" aria-labelledby="cases-heading">
                <div className="section-heading"><div><h2 id="cases-heading">All cases</h2><p>Search, filter, and manage your case records.</p></div><span className="record-count">{visibleNotes.length} {visibleNotes.length === 1 ? "record" : "records"}</span></div>
                <div className="command-bar">
                  <div className="filter-search"><Search size={17} aria-hidden="true" /><input aria-label="Search case titles and notes" placeholder="Filter by case title or note..." value={query} onChange={(event) => setQuery(event.target.value)} /></div>
                  <label className="select-wrap"><span>Status</span><select aria-label="Filter cases by status" value={filter} onChange={(event) => setFilter(event.target.value)}><option value="all">All statuses</option><option value="new">New</option><option value="investigating">Investigating</option><option value="solved">Solved</option></select></label>
                  <label className="select-wrap"><span>Sort</span><select aria-label="Sort cases" value={sort} onChange={(event) => setSort(event.target.value)}><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select></label>
                  <div className="command-spacer" />
                  <button type="button" className="button button-ghost" onClick={refresh} disabled={busy || loading}><RefreshCw size={16} aria-hidden="true" />Refresh</button>
                  <button type="button" className="button button-ghost" onClick={exportCases} disabled={!visibleNotes.length}><Download size={16} aria-hidden="true" />Export CSV</button>
                </div>
                <div className="table-wrap">
                  <table className="case-table">
                    <thead><tr><th scope="col">Case</th><th scope="col">Status</th><th scope="col">Date opened</th><th scope="col" className="actions-col">Actions</th></tr></thead>
                    <tbody>
                      {loading ? <tr><td colSpan="4"><div className="table-state">Loading cases...</div></td></tr> : visibleNotes.length === 0 ? (
                        <tr><td colSpan="4"><div className="empty-state"><span className="empty-icon"><FolderSearch size={24} aria-hidden="true" /></span><h3>{notes.length === 0 ? "No cases yet" : "No matching cases"}</h3><p>{notes.length === 0 ? "Create your first case to start building an investigation." : "Try another search term or status filter."}</p><button type="button" className="button button-primary" onClick={notes.length === 0 ? newCase : () => { setQuery(""); setFilter("all"); }}>{notes.length === 0 ? "Create your first case" : "Clear filters"}</button></div></td></tr>
                      ) : visibleNotes.map((note) => (
                        <tr key={note.id}>
                          <td data-label="Case"><button type="button" className="case-name" onClick={() => editCase(note)}>{note.title}</button><span className="case-preview">{note.description || "No notes recorded"}</span><span className="case-id">ID {note.id.slice(0, 8).toUpperCase()}</span></td>
                          <td data-label="Status"><StatusBadge status={note.status} /></td>
                          <td data-label="Date opened"><time dateTime={note.created_at}>{new Date(note.created_at).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}</time></td>
                          <td data-label="Actions" className="row-actions"><button type="button" className="row-button" onClick={() => editCase(note)} disabled={busy}>Edit</button><button type="button" className="row-button row-delete" onClick={() => deleteNote(note)} disabled={busy}>Delete</button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="table-footer"><span>Showing {visibleNotes.length} of {notes.length} cases</span><span><ShieldCheck size={14} aria-hidden="true" />Browser workspace</span></div>
              </section>
            </>
          ) : (
            <ChatPanel workspaceKey={workspaceKey} messages={messages} setMessages={setMessages} noteCount={notes.length} />
          )}
          <footer className="site-footer"><span>Case Notes</span><span>Organize the details. Follow the story.</span></footer>
        </main>
      </div>
      {drawerOpen && <CaseForm editing={editing} busy={busy} error={error} onSave={saveNote} onClose={() => setDrawerOpen(false)} />}
    </div>
  );
}
