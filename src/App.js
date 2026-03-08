import { useState, useMemo } from "react";
import './index.css';

const PRIORITIES = ["Essential", "Important", "Nice to Have"];

const PRIORITY_STYLES = {
  "Essential": { dot: "#e85d75", bg: "rgba(232,93,117,0.12)", border: "rgba(232,93,117,0.3)", label: "#e85d75" },
  "Important": { dot: "#f0a500", bg: "rgba(240,165,0,0.10)", border: "rgba(240,165,0,0.3)", label: "#f0a500" },
  "Nice to Have": { dot: "#7ec8a4", bg: "rgba(126,200,164,0.10)", border: "rgba(126,200,164,0.3)", label: "#7ec8a4" },
};

const PRIORITY_STYLES_LIGHT = {
  "Essential": { dot: "#c93050", bg: "rgba(201,48,80,0.07)", border: "rgba(201,48,80,0.25)", label: "#c93050" },
  "Important": { dot: "#c47d00", bg: "rgba(196,125,0,0.08)", border: "rgba(196,125,0,0.25)", label: "#c47d00" },
  "Nice to Have": { dot: "#3a9e72", bg: "rgba(58,158,114,0.08)", border: "rgba(58,158,114,0.25)", label: "#3a9e72" },
};

const CATEGORIES = ["Venue", "Catering", "Attire", "Flowers", "Photography", "Music", "Invitations", "Honeymoon", "Other"];
const FONT = "'Avenir Next', 'Avenir', 'Nunito Sans', 'Century Gothic', sans-serif";

const THEMES = {
  dark: {
    bg: "#0e1621",
    bgGrad: "radial-gradient(ellipse at 20% 10%, rgba(232,93,117,0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 90%, rgba(126,200,164,0.07) 0%, transparent 50%)",
    headerBorder: "rgba(255,255,255,0.07)",
    text: "#f0e6d3", textMuted: "#7a9ab0", textFaint: "#4a6a7a", textLabel: "#a0b8c8",
    accent: "#e85d75",
    panelBg: "rgba(255,255,255,0.03)", panelBorder: "rgba(255,255,255,0.09)",
    inputBg: "rgba(255,255,255,0.05)", inputBorder: "rgba(255,255,255,0.12)", inputColor: "#f0e6d3",
    colorScheme: "dark", progressBg: "rgba(255,255,255,0.08)", divider: "rgba(255,255,255,0.06)",
    chipBg: "rgba(255,255,255,0.05)", chipColor: "#6a8a9a",
    toggleBg: "rgba(255,255,255,0.06)", toggleActiveBg: "rgba(232,93,117,0.2)",
    toggleActiveColor: "#e85d75", toggleColor: "#6a8a9a",
    statBg: "rgba(255,255,255,0.03)", statBorder: "rgba(255,255,255,0.07)",
    dotBorder: "#0e1621", dateColor: "#c9a97a",
    bottomNavBg: "rgba(14,22,33,0.95)",
    priorityStyles: PRIORITY_STYLES,
  },
  light: {
    bg: "#f5f0eb",
    bgGrad: "radial-gradient(ellipse at 20% 10%, rgba(201,48,80,0.05) 0%, transparent 50%), radial-gradient(ellipse at 80% 90%, rgba(58,158,114,0.05) 0%, transparent 50%)",
    headerBorder: "rgba(0,0,0,0.08)",
    text: "#1a1a2e", textMuted: "#5a6e7a", textFaint: "#aab8c0", textLabel: "#7a90a0",
    accent: "#c93050",
    panelBg: "rgba(255,255,255,0.8)", panelBorder: "rgba(0,0,0,0.08)",
    inputBg: "#ffffff", inputBorder: "rgba(0,0,0,0.12)", inputColor: "#1a1a2e",
    colorScheme: "light", progressBg: "rgba(0,0,0,0.08)", divider: "rgba(0,0,0,0.07)",
    chipBg: "rgba(0,0,0,0.05)", chipColor: "#7a8a94",
    toggleBg: "rgba(0,0,0,0.06)", toggleActiveBg: "rgba(201,48,80,0.1)",
    toggleActiveColor: "#c93050", toggleColor: "#8a9aa4",
    statBg: "rgba(255,255,255,0.85)", statBorder: "rgba(0,0,0,0.07)",
    dotBorder: "#f5f0eb", dateColor: "#8a6a3a",
    bottomNavBg: "rgba(245,240,235,0.95)",
    priorityStyles: PRIORITY_STYLES_LIGHT,
  },
};

const formatDate = (d) => {
  if (!d) return "";
  const date = new Date(d + "T00:00:00");
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};

const daysUntil = (d) => {
  if (!d) return null;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const due = new Date(d + "T00:00:00");
  return Math.ceil((due - today) / 86400000);
};

const DaysChip = ({ deadline }) => {
  const days = daysUntil(deadline);
  if (days === null) return null;
  const overdue = days < 0;
  const soon = days <= 7 && days >= 0;
  const color = overdue ? "#e85d75" : soon ? "#f0a500" : "#a0b8c8";
  const bg = overdue ? "rgba(232,93,117,0.12)" : soon ? "rgba(240,165,0,0.10)" : "rgba(160,184,200,0.10)";
  const label = overdue ? `${Math.abs(days)}d overdue` : days === 0 ? "Today!" : `${days}d left`;
  return (
    <span style={{ fontSize: 10, fontWeight: 700, color, background: bg, border: `1px solid ${color}40`, borderRadius: 20, padding: "2px 8px", letterSpacing: 0.3, fontFamily: FONT, whiteSpace: "nowrap" }}>
      {label}
    </span>
  );
};

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const T = THEMES[darkMode ? "dark" : "light"];
  const [mobileTab, setMobileTab] = useState("tasks"); // "tasks" | "board" | "timeline"

  const [tasks, setTasks] = useState([
    { id: 1, title: "Book the venue", deadline: "2025-06-15", priority: "Essential", category: "Venue", done: false, notes: "Compare at least 3 options" },
    { id: 2, title: "Choose wedding dress", deadline: "2025-07-01", priority: "Essential", category: "Attire", done: false, notes: "" },
    { id: 3, title: "Send save-the-dates", deadline: "2025-08-01", priority: "Important", category: "Invitations", done: true, notes: "Use digital + printed" },
    { id: 4, title: "Book photographer", deadline: "2025-06-30", priority: "Essential", category: "Photography", done: false, notes: "" },
    { id: 5, title: "Plan honeymoon destination", deadline: "2025-09-01", priority: "Nice to Have", category: "Honeymoon", done: false, notes: "" },
  ]);

  const [form, setForm] = useState({ title: "", deadline: "", priority: "Essential", category: "Venue", notes: "" });
  const [filterPriority, setFilterPriority] = useState("All");
  const [filterDone, setFilterDone] = useState("All");
  const [viewMode, setViewMode] = useState("board");

  const addTask = () => {
    if (!form.title.trim()) return;
    setTasks(prev => [...prev, { ...form, id: Date.now(), done: false }]);
    setForm({ title: "", deadline: "", priority: "Essential", category: "Venue", notes: "" });
    setMobileTab("board");
  };

  const toggleDone = (id) => setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const deleteTask = (id) => setTasks(prev => prev.filter(t => t.id !== id));

  const filtered = useMemo(() => tasks.filter(t => {
    if (filterPriority !== "All" && t.priority !== filterPriority) return false;
    if (filterDone === "Active" && t.done) return false;
    if (filterDone === "Done" && !t.done) return false;
    return true;
  }), [tasks, filterPriority, filterDone]);

  const grouped = useMemo(() => {
    const sorted = [...filtered].sort((a, b) => {
      if (!a.deadline && !b.deadline) return 0;
      if (!a.deadline) return 1;
      if (!b.deadline) return -1;
      return new Date(a.deadline) - new Date(b.deadline);
    });
    const map = {};
    sorted.forEach(t => {
      const key = t.deadline || "No Date";
      if (!map[key]) map[key] = { Essential: [], Important: [], "Nice to Have": [] };
      map[key][t.priority].push(t);
    });
    return map;
  }, [filtered]);

  const stats = {
    total: tasks.length,
    done: tasks.filter(t => t.done).length,
    essential: tasks.filter(t => t.priority === "Essential" && !t.done).length,
  };
  const pct = stats.total ? Math.round((stats.done / stats.total) * 100) : 0;

  const inputStyle = {
    background: T.inputBg, border: `1px solid ${T.inputBorder}`,
    borderRadius: 10, color: T.inputColor, padding: "11px 14px", fontSize: 15,
    outline: "none", width: "100%", fontFamily: FONT, transition: "border 0.2s",
    colorScheme: T.colorScheme,
  };

  const labelStyle = {
    fontSize: 10, fontWeight: 800, letterSpacing: 1.4, color: T.textLabel,
    textTransform: "uppercase", marginBottom: 6, display: "block", fontFamily: FONT,
  };

  return (
    <div className="app-root" style={{ background: T.bg, backgroundImage: T.bgGrad, fontFamily: FONT, color: T.text, minHeight: "100dvh", transition: "background 0.35s, color 0.35s" }}>

      {/* HEADER */}
      <div style={{ borderBottom: `1px solid ${T.headerBorder}`, padding: "16px 20px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100, backdropFilter: "blur(12px)", background: darkMode ? "rgba(14,22,33,0.9)" : "rgba(245,240,235,0.9)" }}>
        <div>
          <div style={{ fontSize: 9, letterSpacing: 3, color: T.accent, textTransform: "uppercase", fontFamily: FONT, fontWeight: 700 }}>✦ Wedding Planner ✦</div>
          <h1 style={{ margin: "2px 0 0", fontSize: 22, fontWeight: 800, color: T.text, letterSpacing: -0.3, lineHeight: 1, fontFamily: FONT }}>Our Big Day</h1>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* Progress pill */}
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 10, color: T.accent, fontWeight: 700, fontFamily: FONT }}>{pct}% done</div>
            <div style={{ width: 80, height: 4, background: T.progressBg, borderRadius: 99, overflow: "hidden", marginTop: 3 }}>
              <div style={{ width: `${pct}%`, height: "100%", background: `linear-gradient(90deg, ${T.accent}, #f0a500)`, borderRadius: 99, transition: "width 0.6s ease" }} />
            </div>
          </div>
          <button onClick={() => setDarkMode(d => !d)} style={{
            background: T.panelBg, border: `1px solid ${T.panelBorder}`,
            borderRadius: 50, width: 36, height: 36, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
            transition: "all 0.3s",
          }}>
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div style={{ padding: "16px 16px 100px" }}>

        {/* ADD TASK PANEL */}
        {mobileTab === "tasks" && (
          <div>
            {/* Stats row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 16 }}>
              {[
                { label: "Total", val: stats.total, color: T.textLabel },
                { label: "Done", val: stats.done, color: "#7ec8a4" },
                { label: "Urgent", val: stats.essential, color: T.accent },
              ].map(s => (
                <div key={s.label} style={{ background: T.statBg, border: `1px solid ${T.statBorder}`, borderRadius: 12, padding: "12px 8px", textAlign: "center" }}>
                  <div style={{ fontSize: 24, fontWeight: 800, color: s.color, lineHeight: 1, fontFamily: FONT }}>{s.val}</div>
                  <div style={{ fontSize: 9, color: T.textFaint, marginTop: 3, letterSpacing: 0.8, textTransform: "uppercase", fontFamily: FONT }}>{s.label}</div>
                </div>
              ))}
            </div>

            <div style={{ background: T.panelBg, border: `1px solid ${T.panelBorder}`, borderRadius: 16, padding: 20 }}>
              <h2 style={{ margin: "0 0 18px", fontSize: 13, fontWeight: 800, letterSpacing: 1.5, color: T.text, textTransform: "uppercase", fontFamily: FONT }}>+ Add New Task</h2>

              <div style={{ marginBottom: 14 }}>
                <label style={labelStyle}>Task Name</label>
                <input style={inputStyle} placeholder="e.g. Book the florist…" value={form.title}
                  onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                  onKeyDown={e => e.key === "Enter" && addTask()} />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 14 }}>
                <div>
                  <label style={labelStyle}>Deadline</label>
                  <input type="date" style={inputStyle} value={form.deadline} onChange={e => setForm(f => ({ ...f, deadline: e.target.value }))} />
                </div>
                <div>
                  <label style={labelStyle}>Category</label>
                  <select style={{ ...inputStyle, cursor: "pointer" }} value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: 14 }}>
                <label style={labelStyle}>Priority</label>
                <div style={{ display: "flex", gap: 6 }}>
                  {PRIORITIES.map(p => {
                    const s = T.priorityStyles[p];
                    const active = form.priority === p;
                    return (
                      <button key={p} onClick={() => setForm(f => ({ ...f, priority: p }))} style={{
                        flex: 1, padding: "9px 4px", borderRadius: 8,
                        border: `1px solid ${active ? s.border : T.inputBorder}`,
                        background: active ? s.bg : "transparent",
                        color: active ? s.label : T.textFaint,
                        fontSize: 10, fontWeight: 700, cursor: "pointer",
                        transition: "all 0.2s", letterSpacing: 0.2, fontFamily: FONT,
                      }}>
                        {p === "Nice to Have" ? "Nice ✦" : p}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div style={{ marginBottom: 18 }}>
                <label style={labelStyle}>Notes</label>
                <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 60 }} placeholder="Optional notes…"
                  value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} />
              </div>

              <button onClick={addTask} style={{
                width: "100%", padding: "14px", borderRadius: 12, border: "none",
                background: `linear-gradient(135deg, ${T.accent}, #c03060)`,
                color: "#fff", fontSize: 15, fontWeight: 800, cursor: "pointer",
                letterSpacing: 0.5, fontFamily: FONT,
              }}>
                Add Task ✦
              </button>
            </div>
          </div>
        )}

        {/* BOARD VIEW */}
        {mobileTab === "board" && (
          <div>
            {/* Filters + view toggle */}
            <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
              <div style={{ display: "flex", gap: 3, background: T.toggleBg, borderRadius: 8, padding: 3, flex: 1 }}>
                {["board", "timeline"].map(tab => (
                  <button key={tab} onClick={() => setViewMode(tab)} style={{
                    flex: 1, padding: "6px", borderRadius: 6, border: "none", cursor: "pointer",
                    fontSize: 11, fontWeight: 800, fontFamily: FONT,
                    background: viewMode === tab ? T.toggleActiveBg : "transparent",
                    color: viewMode === tab ? T.toggleActiveColor : T.toggleColor,
                    transition: "all 0.2s",
                  }}>
                    {tab === "board" ? "⊞ Board" : "◷ Timeline"}
                  </button>
                ))}
              </div>
              <select value={filterPriority} onChange={e => setFilterPriority(e.target.value)}
                style={{ ...inputStyle, width: "auto", fontSize: 12, padding: "7px 10px", flex: "0 0 auto" }}>
                <option value="All">All</option>
                {PRIORITIES.map(p => <option key={p}>{p}</option>)}
              </select>
              <select value={filterDone} onChange={e => setFilterDone(e.target.value)}
                style={{ ...inputStyle, width: "auto", fontSize: 12, padding: "7px 10px", flex: "0 0 auto" }}>
                <option value="All">All</option>
                <option value="Active">Active</option>
                <option value="Done">Done</option>
              </select>
            </div>

            {viewMode === "board" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                {Object.keys(grouped).length === 0 && (
                  <div style={{ textAlign: "center", color: T.textFaint, padding: "50px 0", fontSize: 14, fontFamily: FONT }}>No tasks yet — tap + to add one ✦</div>
                )}
                {Object.entries(grouped).map(([date, byPriority]) => {
                  const allEmpty = PRIORITIES.every(p => byPriority[p].length === 0);
                  if (allEmpty) return null;
                  return (
                    <div key={date}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                        <div style={{ fontSize: 12, fontWeight: 800, color: T.dateColor, letterSpacing: 0.3, fontFamily: FONT, whiteSpace: "nowrap" }}>
                          {date === "No Date" ? "No Deadline" : formatDate(date)}
                        </div>
                        {date !== "No Date" && <DaysChip deadline={date} />}
                        <div style={{ flex: 1, height: 1, background: T.divider }} />
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                        {PRIORITIES.map(priority => {
                          const items = byPriority[priority];
                          if (items.length === 0) return null;
                          const s = T.priorityStyles[priority];
                          return (
                            <div key={priority}>
                              <div style={{ fontSize: 9, fontWeight: 800, letterSpacing: 1.5, color: s.label, textTransform: "uppercase", marginBottom: 5, paddingLeft: 2, fontFamily: FONT }}>
                                ● {priority}
                              </div>
                              <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                                {items.map(task => <TaskCard key={task.id} task={task} s={s} T={T} onToggle={toggleDone} onDelete={deleteTask} />)}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {viewMode === "timeline" && (
              <TimelineView tasks={filtered} T={T} onToggle={toggleDone} onDelete={deleteTask} />
            )}
          </div>
        )}
      </div>

      {/* BOTTOM NAV */}
      <div style={{
        position: "fixed", bottom: 0, left: 0, right: 0,
        background: T.bottomNavBg,
        backdropFilter: "blur(16px)",
        borderTop: `1px solid ${T.headerBorder}`,
        display: "flex", padding: "8px 0 max(8px, env(safe-area-inset-bottom))",
        zIndex: 200,
      }}>
        {[
          { id: "tasks", icon: "✏️", label: "Add Task" },
          { id: "board", icon: "📋", label: "My Tasks" },
        ].map(tab => (
          <button key={tab.id} onClick={() => setMobileTab(tab.id)} style={{
            flex: 1, background: "none", border: "none", cursor: "pointer",
            display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
            padding: "4px 0",
          }}>
            <span style={{ fontSize: 22 }}>{tab.icon}</span>
            <span style={{
              fontSize: 10, fontWeight: 700, fontFamily: FONT, letterSpacing: 0.3,
              color: mobileTab === tab.id ? T.accent : T.textFaint,
            }}>{tab.label}</span>
            {mobileTab === tab.id && (
              <div style={{ width: 20, height: 2, background: T.accent, borderRadius: 99 }} />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function TaskCard({ task, s, T, onToggle, onDelete }) {
  return (
    <div style={{
      display: "flex", alignItems: "flex-start", gap: 12,
      background: task.done ? T.panelBg : s.bg,
      border: `1px solid ${task.done ? T.panelBorder : s.border}`,
      borderRadius: 12, padding: "12px 14px",
      opacity: task.done ? 0.55 : 1, transition: "all 0.25s",
    }}>
      <button onClick={() => onToggle(task.id)} style={{
        width: 22, height: 22, borderRadius: 6, flexShrink: 0, marginTop: 1,
        border: `2px solid ${task.done ? s.dot : T.inputBorder}`,
        background: task.done ? s.dot : "transparent",
        cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s",
      }}>
        {task.done && <span style={{ color: "#fff", fontSize: 12, lineHeight: 1 }}>✓</span>}
      </button>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
          <span style={{ fontSize: 14, color: T.text, textDecoration: task.done ? "line-through" : "none", fontWeight: 600, fontFamily: FONT }}>{task.title}</span>
          <span style={{ fontSize: 10, color: T.chipColor, background: T.chipBg, borderRadius: 20, padding: "1px 7px", letterSpacing: 0.2, fontFamily: FONT }}>{task.category}</span>
        </div>
        {task.notes && <div style={{ fontSize: 12, color: T.textMuted, marginTop: 3, fontFamily: FONT }}>{task.notes}</div>}
        {task.deadline && (
          <div style={{ marginTop: 4 }}>
            <DaysChip deadline={task.deadline} />
          </div>
        )}
      </div>
      <button onClick={() => onDelete(task.id)} style={{ background: "none", border: "none", color: T.textFaint, cursor: "pointer", fontSize: 20, padding: 0, lineHeight: 1, flexShrink: 0 }}
        onTouchStart={e => e.currentTarget.style.color = T.accent}
        onTouchEnd={e => { onDelete(task.id); }}
        onMouseOver={e => e.currentTarget.style.color = T.accent}
        onMouseOut={e => e.currentTarget.style.color = T.textFaint}>×</button>
    </div>
  );
}

function TimelineView({ tasks, T, onToggle, onDelete }) {
  const sorted = [...tasks].sort((a, b) => {
    if (!a.deadline && !b.deadline) return 0;
    if (!a.deadline) return 1;
    if (!b.deadline) return -1;
    return new Date(a.deadline) - new Date(b.deadline);
  });

  if (sorted.length === 0) return (
    <div style={{ textAlign: "center", color: T.textFaint, padding: "50px 0", fontSize: 14, fontFamily: FONT }}>No tasks to show ✦</div>
  );

  return (
    <div style={{ position: "relative", paddingLeft: 24 }}>
      <div style={{ position: "absolute", left: 7, top: 8, bottom: 8, width: 1, background: `linear-gradient(to bottom, ${T.accent}50, #7ec8a430)` }} />
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {sorted.map(task => {
          const s = T.priorityStyles[task.priority];
          return (
            <div key={task.id} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <div style={{
                position: "absolute", left: 2, width: 10, height: 10, borderRadius: "50%",
                background: task.done ? T.textFaint : s.dot, marginTop: 12,
                border: `2px solid ${T.dotBorder}`,
                boxShadow: task.done ? "none" : `0 0 6px ${s.dot}80`,
              }} />
              <div style={{
                flex: 1, background: task.done ? T.panelBg : s.bg,
                border: `1px solid ${task.done ? T.panelBorder : s.border}`,
                borderRadius: 12, padding: "10px 12px", opacity: task.done ? 0.5 : 1,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
                      <button onClick={() => onToggle(task.id)} style={{
                        width: 18, height: 18, borderRadius: 5, flexShrink: 0,
                        border: `2px solid ${task.done ? s.dot : T.inputBorder}`,
                        background: task.done ? s.dot : "transparent", cursor: "pointer",
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}>
                        {task.done && <span style={{ color: "#fff", fontSize: 10 }}>✓</span>}
                      </button>
                      <span style={{ fontSize: 13, color: T.text, textDecoration: task.done ? "line-through" : "none", fontWeight: 600, fontFamily: FONT }}>{task.title}</span>
                    </div>
                    <div style={{ display: "flex", gap: 5, marginTop: 4, flexWrap: "wrap", paddingLeft: 24 }}>
                      <span style={{ fontSize: 9, color: s.label, fontWeight: 700, fontFamily: FONT }}>{task.priority}</span>
                      <span style={{ fontSize: 9, color: T.chipColor, background: T.chipBg, borderRadius: 20, padding: "1px 6px", fontFamily: FONT }}>{task.category}</span>
                      {task.deadline && <DaysChip deadline={task.deadline} />}
                    </div>
                    {task.notes && <div style={{ fontSize: 11, color: T.textMuted, marginTop: 3, paddingLeft: 24, fontFamily: FONT }}>{task.notes}</div>}
                  </div>
                  <button onClick={() => onDelete(task.id)} style={{ background: "none", border: "none", color: T.textFaint, cursor: "pointer", fontSize: 18, padding: 0, flexShrink: 0, marginLeft: 8 }}
                    onMouseOver={e => e.currentTarget.style.color = T.accent}
                    onMouseOut={e => e.currentTarget.style.color = T.textFaint}>×</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
