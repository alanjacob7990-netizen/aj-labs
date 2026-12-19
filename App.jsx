import { useEffect, useMemo, useState } from "react";
import {
  Activity, ArrowUpRight, Check, CheckCircle2, Circle, Clock3, Coins,
  LayoutDashboard, ListTodo, Moon, Plus, Search, Sparkles, Sun, Target,
  Trash2, Wallet, X, BookOpen, CalendarDays
} from "lucide-react";

const todayKey = () => new Date().toISOString().slice(0, 10);
const initial = {
  tasks: [
    { id: 1, title: "Plan the week", done: true, date: todayKey(), priority: "Medium" },
    { id: 2, title: "Read for 20 minutes", done: false, date: todayKey(), priority: "Low" },
    { id: 3, title: "Review monthly expenses", done: false, date: todayKey(), priority: "High" }
  ],
  habits: [
    { id: 1, name: "Drink 2L water", done: false },
    { id: 2, name: "Move for 30 minutes", done: false },
    { id: 3, name: "Read", done: true },
    { id: 4, name: "Sleep on time", done: false }
  ],
  expenses: [
    { id: 1, title: "Groceries", amount: 850, category: "Food", date: todayKey() },
    { id: 2, title: "Transport", amount: 220, category: "Travel", date: todayKey() }
  ],
  notes: "Small steps, repeated daily, create meaningful change."
};
const loadData = () => {
  try { return { ...initial, ...JSON.parse(localStorage.getItem("lifeos-data") || "{}") }; }
  catch { return initial; }
};
const money = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n || 0);

function App() {
  const [data, setData] = useState(loadData);
  const [page, setPage] = useState("Overview");
  const [dark, setDark] = useState(true);
  const [taskText, setTaskText] = useState("");
  const [expenseTitle, setExpenseTitle] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [expenseCategory, setExpenseCategory] = useState("Food");
  const [query, setQuery] = useState("");

  useEffect(() => localStorage.setItem("lifeos-data", JSON.stringify(data)), [data]);

  const update = (key, value) => setData(prev => ({ ...prev, [key]: value }));
  const completed = data.tasks.filter(t => t.done).length;
  const habitDone = data.habits.filter(h => h.done).length;
  const spent = data.expenses.reduce((sum, e) => sum + Number(e.amount), 0);
  const filteredTasks = useMemo(() => data.tasks.filter(t => t.title.toLowerCase().includes(query.toLowerCase())), [data.tasks, query]);

  const addTask = (e) => {
    e.preventDefault();
    if (!taskText.trim()) return;
    update("tasks", [{ id: Date.now(), title: taskText.trim(), done: false, date: todayKey(), priority: "Medium" }, ...data.tasks]);
    setTaskText("");
  };
  const addExpense = (e) => {
    e.preventDefault();
    const amount = Number(expenseAmount);
    if (!expenseTitle.trim() || !Number.isFinite(amount) || amount <= 0) return;
    update("expenses", [{ id: Date.now(), title: expenseTitle.trim(), amount, category: expenseCategory, date: todayKey() }, ...data.expenses]);
    setExpenseTitle(""); setExpenseAmount("");
  };
  const toggleTask = id => update("tasks", data.tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const remove = (key, id) => update(key, data[key].filter(item => item.id !== id));
  const toggleHabit = id => update("habits", data.habits.map(h => h.id === id ? { ...h, done: !h.done } : h));

  const nav = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "Tasks", icon: ListTodo },
    { name: "Habits", icon: Activity },
    { name: "Expenses", icon: Wallet },
    { name: "Notes", icon: BookOpen }
  ];

  return (
    <div className={dark ? "app dark" : "app light"}>
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><Sparkles size={19}/></div><span>life<span className="brand-accent">os</span></span></div>
        <div className="workspace-label">WORKSPACE</div>
        <nav>{nav.map(({ name, icon: Icon }) => <button key={name} onClick={() => setPage(name)} className={`nav-item ${page === name ? "active" : ""}`}><Icon size={18}/>{name}{page === name && <span className="nav-dot"/>}</button>)}</nav>
        <div className="sidebar-bottom">
          <div className="tip-card"><div className="tip-icon"><Target size={17}/></div><strong>One day at a time.</strong><p>Make today count. Your progress adds up.</p></div>
          <div className="profile"><div className="avatar">Y</div><div><strong>Your workspace</strong><small>Personal account</small></div><span className="online-dot"/></div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> <strong>{page}</strong></div>
          <div className="top-actions"><span className="today"><CalendarDays size={15}/>{new Date().toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}</span><button className="icon-btn" onClick={() => setDark(!dark)} aria-label="Toggle theme">{dark ? <Sun size={18}/> : <Moon size={18}/>}</button></div>
        </header>

        <div className="content">
          {page === "Overview" && <>
            <section className="welcome">
              <div><div className="eyebrow"><span className="live-dot"/> YOUR PERSONAL SPACE</div><h1>Make room for <span>what matters.</span></h1><p>A little clarity goes a long way. Here's your snapshot for today.</p></div>
              <div className="welcome-art"><div className="orb orb-one"/><div className="orb orb-two"/><Sparkles size={42}/></div>
            </section>
            <section className="stats-grid">
              <Stat icon={ListTodo} label="Tasks completed" value={`${completed}/${data.tasks.length}`} note={data.tasks.length ? `${Math.round(completed / data.tasks.length * 100)}% of your list` : "No tasks yet"} color="purple"/>
              <Stat icon={Activity} label="Habits checked" value={`${habitDone}/${data.habits.length}`} note="Today's consistency" color="green"/>
              <Stat icon={Coins} label="Total expenses" value={money(spent)} note={`${data.expenses.length} recorded entries`} color="orange"/>
            </section>
            <div className="section-heading"><div><h2>Your day, in focus</h2><p>Keep your next steps simple and clear.</p></div><button className="text-link" onClick={() => setPage("Tasks")}>View tasks <ArrowUpRight size={15}/></button></div>
            <div className="overview-grid">
              <section className="panel task-panel"><div className="panel-head"><div><h3>Today's tasks</h3><p>Your priorities for today</p></div><span className="count-pill">{data.tasks.filter(t => !t.done).length} left</span></div>
                {data.tasks.slice(0, 4).map(task => <TaskRow key={task.id} task={task} onToggle={toggleTask}/>)}
                {!data.tasks.length && <Empty text="Nothing on your list yet."/>}
                <button className="add-inline" onClick={() => setPage("Tasks")}><Plus size={16}/> Add a task</button>
              </section>
              <section className="panel habit-panel"><div className="panel-head"><div><h3>Daily habits</h3><p>Consistency over perfection</p></div><span className="habit-score">{habitDone}/{data.habits.length}</span></div>
                <div className="habit-progress"><div style={{ width: `${data.habits.length ? habitDone / data.habits.length * 100 : 0}%` }}/></div>
                {data.habits.map(h => <button className="habit-row" key={h.id} onClick={() => toggleHabit(h.id)}><span className={`habit-check ${h.done ? "checked" : ""}`}>{h.done && <Check size={13}/>}</span><span className={h.done ? "muted-strike" : ""}>{h.name}</span></button>)}
                <button className="add-inline" onClick={() => setPage("Habits")}><Plus size={16}/> Manage habits</button>
              </section>
            </div>
            <section className="quote-strip"><div className="quote-icon"><Sparkles size={19}/></div><div><strong>A thought to carry with you</strong><p>{data.notes.trim() || "Write a reminder that keeps you grounded."}</p></div></section>
          </>}

          {page === "Tasks" && <PageHeader title="Tasks" subtitle="Capture what needs doing, then take it one step at a time."/>}
          {page === "Tasks" && <section className="panel page-panel">
            <form className="add-form" onSubmit={addTask}><input value={taskText} onChange={e => setTaskText(e.target.value)} placeholder="What needs to get done?" aria-label="New task"/><button className="primary-btn" type="submit"><Plus size={17}/> Add task</button></form>
            <div className="toolbar"><span>{completed} completed · {data.tasks.length - completed} remaining</span><div className="search-box"><Search size={15}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search tasks"/></div></div>
            {filteredTasks.map(task => <div className="managed-row" key={task.id}><TaskRow task={task} onToggle={toggleTask}/><button className="delete-btn" onClick={() => remove("tasks", task.id)} aria-label="Delete task"><Trash2 size={16}/></button></div>)}
            {!filteredTasks.length && <Empty text="No matching tasks. Add one above."/>}
          </section>}

          {page === "Habits" && <><PageHeader title="Daily habits" subtitle="Build routines that support the life you want."/><section className="panel page-panel"><div className="habit-summary"><div><span className="eyebrow">TODAY'S PROGRESS</span><h2>{habitDone} of {data.habits.length} habits completed</h2></div><div className="big-progress">{Math.round((habitDone / (data.habits.length || 1)) * 100)}%</div></div><div className="habit-progress large"><div style={{width:`${data.habits.length ? habitDone/data.habits.length*100 : 0}%`}}/></div>{data.habits.map(h => <div className="managed-row" key={h.id}><button className="habit-row expanded" onClick={() => toggleHabit(h.id)}><span className={`habit-check ${h.done ? "checked" : ""}`}>{h.done && <Check size={13}/>}</span><span className={h.done ? "muted-strike" : ""}>{h.name}</span></button><button className="delete-btn" onClick={() => remove("habits", h.id)} aria-label="Delete habit"><Trash2 size={16}/></button></div>)}<AddHabit onAdd={name => update("habits", [...data.habits, {id:Date.now(), name, done:false}])}/></section></>}

          {page === "Expenses" && <><PageHeader title="Expenses" subtitle="Keep an eye on your spending without the clutter."/><section className="stats-grid one-stat"><Stat icon={Wallet} label="Tracked spending" value={money(spent)} note="All recorded expenses" color="orange"/></section><section className="panel page-panel"><form className="expense-form" onSubmit={addExpense}><input value={expenseTitle} onChange={e => setExpenseTitle(e.target.value)} placeholder="Expense name" aria-label="Expense name"/><input type="number" min="1" step="1" value={expenseAmount} onChange={e => setExpenseAmount(e.target.value)} placeholder="Amount (₹)" aria-label="Amount"/><select value={expenseCategory} onChange={e => setExpenseCategory(e.target.value)} aria-label="Category"><option>Food</option><option>Travel</option><option>Shopping</option><option>Bills</option><option>Health</option><option>Other</option></select><button className="primary-btn" type="submit"><Plus size={17}/> Add</button></form><div className="panel-head list-head"><div><h3>Recent expenses</h3><p>Your locally saved entries</p></div></div>{data.expenses.map(item => <div className="expense-row" key={item.id}><div className="expense-symbol"><Wallet size={17}/></div><div className="expense-info"><strong>{item.title}</strong><small>{item.category} · {item.date}</small></div><strong className="expense-value">{money(item.amount)}</strong><button className="delete-btn" onClick={() => remove("expenses", item.id)} aria-label="Delete expense"><Trash2 size={16}/></button></div>)}{!data.expenses.length && <Empty text="No expenses recorded yet."/>}</section></>}

          {page === "Notes" && <><PageHeader title="Your notes" subtitle="A quiet place to keep thoughts, plans and reminders."/><section className="panel notes-panel"><div className="notes-top"><div className="notes-icon"><BookOpen size={19}/></div><div><h3>Quick note</h3><p>Autosaved on this device</p></div><span className="saved-label"><CheckCircle2 size={14}/> Saved</span></div><textarea value={data.notes} onChange={e => update("notes", e.target.value)} placeholder="Start writing..." /><div className="notes-foot"><span>{data.notes.length} characters</span><span>Private · Stored locally</span></div></section></>}
          <footer>Made for a more intentional everyday. <span>LifeOS v1.0</span></footer>
        </div>
      </main>
    </div>
  );
}

function Stat({ icon: Icon, label, value, note, color }) {
  return <div className="stat-card"><div className={`stat-icon ${color}`}><Icon size={19}/></div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-note">{note}</div></div>;
}
function TaskRow({ task, onToggle }) {
  return <button className="task-row" onClick={() => onToggle(task.id)}><span className={`task-check ${task.done ? "checked" : ""}`}>{task.done && <Check size={13}/>}</span><span className={task.done ? "muted-strike" : ""}>{task.title}</span><span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span></button>;
}
function PageHeader({ title, subtitle }) { return <div className="page-title"><div className="eyebrow"><span className="live-dot"/> YOUR PERSONAL SPACE</div><h1>{title}</h1><p>{subtitle}</p></div>; }
function Empty({ text }) { return <div className="empty-state"><Circle size={20}/>{text}</div>; }
function AddHabit({ onAdd }) {
  const [name, setName] = useState("");
  return <form className="add-form habit-add" onSubmit={e => {e.preventDefault(); if(name.trim()){onAdd(name.trim());setName("");}}}><input value={name} onChange={e => setName(e.target.value)} placeholder="Add a new habit..." aria-label="New habit"/><button className="primary-btn" type="submit"><Plus size={17}/> Add habit</button></form>;
}
