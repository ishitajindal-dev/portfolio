import { useMemo, useState } from 'react';
import { LayoutDashboard, CheckSquare, CalendarDays, Settings, Search, Plus, Bell, ChevronDown, MoreHorizontal, Circle, CheckCircle2, Clock3, Flag, FolderKanban, Menu } from 'lucide-react';

const initialTasks = [
  {id:1,title:'Finalize onboarding flow',project:'Website Redesign',date:'Today',priority:'High',done:false},
  {id:2,title:'Review mobile navigation states',project:'Mobile App',date:'Today',priority:'Medium',done:false},
  {id:3,title:'Prepare component documentation',project:'Design System',date:'Tomorrow',priority:'Low',done:false},
  {id:4,title:'Fix responsive card layout',project:'Website Redesign',date:'Tomorrow',priority:'High',done:true},
  {id:5,title:'Share sprint progress with team',project:'Mobile App',date:'Fri, Dec 5',priority:'Medium',done:false}
];
const projects = [
  {name:'Website Redesign',tag:'Web',color:'violet',progress:72,tasks:'18/25'},
  {name:'Mobile App',tag:'Mobile',color:'blue',progress:48,tasks:'12/25'},
  {name:'Design System',tag:'UI Kit',color:'orange',progress:86,tasks:'19/22'}
];
function App(){
 const [tasks,setTasks]=useState(initialTasks),[filter,setFilter]=useState('All tasks'),[query,setQuery]=useState(''),[showForm,setShowForm]=useState(false),[newTitle,setNewTitle]=useState(''),[menu,setMenu]=useState(false);
 const visible=useMemo(()=>tasks.filter(t=>(filter==='All tasks'||(filter==='Today'?t.date==='Today':filter==='Completed'?t.done:!t.done))&&t.title.toLowerCase().includes(query.toLowerCase())),[tasks,filter,query]);
 const done=tasks.filter(t=>t.done).length;
 const addTask=()=>{if(!newTitle.trim())return;setTasks([{id:Date.now(),title:newTitle.trim(),project:'Personal',date:'Today',priority:'Medium',done:false},...tasks]);setNewTitle('');setShowForm(false)};
 return <div className="shell">
  <aside className="sidebar"><div className="brand"><span className="brand-icon"><FolderKanban size={20}/></span><span>devtrack</span></div>
   <div className="workspace-label">WORKSPACE <ChevronDown size={13}/></div><div className="workspace"><div className="avatar">I</div><div><b>Ishita's workspace</b><small>Personal plan</small></div><MoreHorizontal size={17}/></div>
   <p className="nav-caption">MENU</p><nav><button className="nav-item active"><LayoutDashboard size={18}/>Overview</button><button className="nav-item" onClick={()=>setFilter('All tasks')}><CheckSquare size={18}/>My tasks</button><button className="nav-item" onClick={()=>setFilter('Today')}><CalendarDays size={18}/>Today</button></nav>
   <p className="nav-caption projects-label">YOUR PROJECTS <Plus size={15}/></p>{projects.map(p=><div className="project-nav" key={p.name}><i className={p.color}></i>{p.name}</div>)}
   <div className="sidebar-bottom"><button className="nav-item"><Settings size={18}/>Settings</button><div className="profile"><div className="avatar">IJ</div><div><b>Ishita Jindal</b><small>Free workspace</small></div><MoreHorizontal size={17}/></div></div>
  </aside>
  <main className="main"><header className="topbar"><button className="mobile-menu"><Menu/></button><div className="crumb">Workspace <span>/</span> <b>Overview</b></div><div className="top-actions"><div className="search"><Search size={16}/><input placeholder="Search tasks..." value={query} onChange={e=>setQuery(e.target.value)}/><kbd>⌘ K</kbd></div><button className="icon-btn"><Bell size={18}/><i/></button><div className="avatar small">IJ</div></div></header>
   <section className="content"><div className="welcome"><div><div className="eyebrow">MONDAY, DECEMBER 1, 2026</div><h1>Good morning, Ishita <span>✦</span></h1><p>Here's what's happening with your projects today.</p></div><button className="primary" onClick={()=>setShowForm(true)}><Plus size={17}/> New task</button></div>
   <div className="stats"><article className="stat-card"><div className="stat-head">Total tasks <span className="stat-icon purple"><CheckSquare size={17}/></span></div><strong>{tasks.length.toString().padStart(2,'0')}</strong><small><span className="positive">↗ 12%</span> vs. last week</small></article><article className="stat-card"><div className="stat-head">Completed <span className="stat-icon green"><CheckCircle2 size={17}/></span></div><strong>{done.toString().padStart(2,'0')}</strong><small><span className="positive">{tasks.length?Math.round(done/tasks.length*100):0}%</span> completion rate</small></article><article className="stat-card"><div className="stat-head">In progress <span className="stat-icon blue"><Clock3 size={17}/></span></div><strong>{(tasks.length-done).toString().padStart(2,'0')}</strong><small>Keep up the momentum</small></article><article className="stat-card"><div className="stat-head">Active projects <span className="stat-icon orange"><FolderKanban size={17}/></span></div><strong>03</strong><small>Across your workspace</small></article></div>
   <div className="section-grid"><section className="panel tasks-panel"><div className="panel-heading"><div><h2>My tasks</h2><p>Stay on top of your priorities</p></div><button className="text-button" onClick={()=>setFilter('All tasks')}>View all <span>→</span></button></div><div className="tabs">{['All tasks','Today','Upcoming','Completed'].map(x=><button key={x} className={filter===x?'selected':''} onClick={()=>setFilter(x)}>{x}</button>)}</div>
    {showForm&&<div className="new-task"><input autoFocus placeholder="What needs to get done?" value={newTitle} onChange={e=>setNewTitle(e.target.value)} onKeyDown={e=>e.key==='Enter'&&addTask()}/><button onClick={addTask}>Add</button><button className="cancel" onClick={()=>setShowForm(false)}>Cancel</button></div>}
    <div className="task-list">{visible.map(t=><div className="task-row" key={t.id}><button className="check" onClick={()=>setTasks(tasks.map(x=>x.id===t.id?{...x,done:!x.done}:x))}>{t.done?<CheckCircle2 className="checked" size={19}/>:<Circle size={19}/>}</button><div className="task-info"><b className={t.done?'strike':''}>{t.title}</b><small><span className="dot"></span>{t.project}</small></div><span className={'priority '+t.priority.toLowerCase()}><Flag size={12}/>{t.priority}</span><span className="task-date">{t.date}</span><button className="more"><MoreHorizontal size={17}/></button></div>)}{visible.length===0&&<div className="empty">No tasks here. Add a task to get started.</div>}</div>
   </section>
   <section className="panel projects-panel"><div className="panel-heading"><div><h2>Projects</h2><p>Track your ongoing work</p></div><button className="more"><MoreHorizontal size={18}/></button></div><div className="project-list">{projects.map(p=><div className="project-card" key={p.name}><div className="project-top"><div className={'project-symbol '+p.color}><FolderKanban size={17}/></div><span className="tag">{p.tag}</span></div><b>{p.name}</b><div className="project-meta"><span>Progress</span><strong>{p.progress}%</strong></div><div className="progress"><i style={{width:p.progress+'%'}} className={p.color}></i></div><small>{p.tasks} tasks completed</small></div>)}</div><button className="outline" onClick={()=>setShowForm(true)}><Plus size={16}/> Create a task</button></section></div>
   <footer>Made with care · DevTrack personal workspace <span>React · JavaScript · CSS</span></footer>
   </section>
  </main>
 </div>
}
export default App;