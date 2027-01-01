import { useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { ChevronDown, Copy, ExternalLink, Github, Linkedin, Mail, Moon, Printer, Search, Sun, Terminal } from 'lucide-react'
import { cvData, tagLabels, type CvTag } from '../data/cvData'

export function ThemeToggle({dark,setDark}:{dark:boolean;setDark:(v:boolean)=>void}) {
  return <button onClick={()=>setDark(!dark)} aria-label={`Switch to ${dark?'light':'dark'} theme`} className="icon-btn">{dark?<Sun size={16}/>:<Moon size={16}/>}<span className="hidden sm:inline">{dark?'Light':'Dark'}</span></button>
}

export function CvHeader({dark,setDark}:{dark:boolean;setDark:(v:boolean)=>void}) {
  const [copied,setCopied]=useState(false)
  const [proofIndex,setProofIndex]=useState(0)
  const [nairobiTime,setNairobiTime]=useState('')
  useEffect(()=>{
    const update=()=>setNairobiTime(new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Nairobi',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date()))
    update(); const timer=window.setInterval(update,30000); return()=>window.clearInterval(timer)
  },[])
  const proof=cvData.proofDeck[proofIndex]
  const copy=async()=>{try{await navigator.clipboard.writeText(cvData.person.email);setCopied(true);setTimeout(()=>setCopied(false),1800)}catch{window.location.href=`mailto:${cvData.person.email}`}}
  return <>
    <header className="topbar">
      <a href="#top" className="brand"><span className="brand-box">MO</span><strong>martinowino.cv</strong></a>
      <div className="prompt">~/cv <span>›</span></div>
      <nav className="topnav" aria-label="Primary">
        <a href="#about">About</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#journal">Journal</a><a href="#notes">Notes</a><a href="#recommendations">Recommendations</a><a href="#contact">Contact</a>
      </nav>
      <div className="top-actions"><ThemeToggle dark={dark} setDark={setDark}/><button onClick={()=>window.print()} className="print-btn"><Printer size={15}/> <span>Print CV</span></button></div>
    </header>
    <section id="about" className="hero cv-grid terminal-reveal">
      <div className="portrait-frame">
        <img src={cvData.person.portrait} alt="Martin Owino" className="portrait"/>
        <div className="portrait-meta"><span><i></i> open to fintech & digital banking roles</span><span>Nairobi {nairobiTime} EAT</span></div>
      </div>
      <div className="hero-main">
        <div className="eyebrow"><span>MARTIN OWINO / CV</span><span>updated Jan 2027</span></div>
        <h1>{cvData.person.name}</h1>
        <p className="headline">{cvData.person.roleHeadline}</p>
        <p className="summary">{cvData.person.summary}</p>
        <div className="metadata">
          <span>⌖ {cvData.person.location}</span><span>● {cvData.person.availability}</span>
          <a href={cvData.person.linkedin} target="_blank" rel="noreferrer"><Linkedin size={14}/> LinkedIn</a>
          <a href={cvData.person.github} target="_blank" rel="noreferrer"><Github size={14}/> GitHub</a>
          <button onClick={copy}><Mail size={14}/> {copied?'Copied':cvData.person.email} <Copy size={12}/></button>
        </div>
        <button className="proof-deck" onClick={()=>setProofIndex((proofIndex+1)%cvData.proofDeck.length)} aria-label="Show next proof point">
          <span className="proof-label">{proof.label} / {String(proofIndex+1).padStart(2,'0')}</span>
          <strong>{proof.value}</strong>
          <span>{proof.detail}</span>
          <i>shuffle proof ↻</i>
        </button>
      </div>
    </section>
  </>
}

export function ExperienceList({active}:{active:CvTag|'all'}) {
  const items=cvData.experience.filter(x=>active==='all'||x.tags.includes(active))
  return <section id="experience" className="stream-section terminal-reveal">
    <div className="section-head"><span>01 / EXPERIENCE</span><small>{items.length} entries</small></div>
    <div className="timeline">
      {items.map((x,i)=><article key={x.id} className="timeline-entry terminal-reveal">
        <div className="timeline-rail"><span>{String(i+1).padStart(2,'0')}</span><i></i></div>
        <div>
          <div className="role-head"><div><h3>{x.role}</h3><p>{x.organization} · {x.location}</p></div><time>{x.dates}</time></div>
          {x.current&&<span className="status-badge">CURRENT</span>}
          <p className="role-summary">{x.summary}</p>
          <ul>{x.impacts.map(v=><li key={v}>{v}</li>)}</ul>
          <details><summary>Technical / systems notes <ChevronDown size={14}/></summary><p>{x.technicalNotes}</p></details>
          <div className="tag-row">{x.tags.map(t=><span key={t}>{tagLabels[t]}</span>)}</div>
        </div>
      </article>)}
    </div>
  </section>
}

export function ProjectGrid({active}:{active:CvTag|'all'}) {
  const items=cvData.projects.filter(x=>active==='all'||x.tags.includes(active))
  return <section id="projects" className="stream-section terminal-reveal">
    <div className="section-head"><span>02 / PROJECTS & SYSTEMS</span><small>{items.length} entries</small></div>
    <div className="project-grid">{items.map(p=><article key={p.id} className="project-card terminal-reveal">
      <div className="project-status">{p.status==='Live'?'● LIVE':'○ IN PROGRESS'}</div>
      <h3>{p.name}</h3><p className="project-line">{p.line}</p>
      <p className="audience"><strong>For:</strong> {p.audience}</p>
      <div className="stack">{p.stack.map(s=><span key={s}>{s}</span>)}</div>
      <div className="project-links">{p.links.map(l=><a key={l.label} href={l.href} target={l.href.startsWith('#')?'_self':'_blank'} rel="noreferrer">{l.label}<ExternalLink size={13}/></a>)}</div>
    </article>)}</div>
  </section>
}

export function NotesList({active}:{active:CvTag|'all'}) {
  const items=cvData.notes.filter(x=>active==='all'||x.tags.includes(active))
  return <section id="notes" className="stream-section terminal-reveal">
    <div className="section-head"><span>03 / WORKING NOTES & SHIPPED LOGS</span><small>{items.length} entries</small></div>
    <div className="notes">{items.map(n=><article key={n.id} className="terminal-reveal"><time>{n.date}</time><div><h3>{n.title}</h3><p>{n.summary}</p><div className="tag-row">{n.tags.map(t=><span key={t}>{tagLabels[t]}</span>)}</div></div></article>)}</div>
  </section>
}

export function JournalList({active}:{active:CvTag|'all'}) {
  const items=cvData.journal.filter(x=>active==='all'||x.tags.includes(active))
  return <section id="journal" className="stream-section terminal-reveal">
    <div className="section-head"><span>04 / JOURNAL / NOTABLE ENTRIES</span><small>{items.length} entries</small></div>
    <div className="journal-grid">{items.map(entry=><article key={entry.id} className="journal-entry terminal-reveal">
      <time>{entry.date}</time>
      <h3>{entry.title}</h3>
      <p>{entry.excerpt}</p>
      <div className="tag-row">{entry.tags.map(t=><span key={t}>{tagLabels[t]}</span>)}</div>
    </article>)}</div>
  </section>
}

export function TagSidebar({active,setActive}:{active:CvTag|'all';setActive:(v:CvTag|'all')=>void}) {
  const counts=useMemo(()=>Object.fromEntries(cvData.tags.map(t=>[t,[...cvData.experience,...cvData.projects,...cvData.notes,...cvData.journal].filter(x=>x.tags.includes(t)).length])),[])
  return <aside className="sidebar">
    <div className="sidebar-block terminal-reveal"><h2>INDEX / FILTER</h2><div className="filter-pills">
      <button className={active==='all'?'active':''} onClick={()=>setActive('all')}>All <span>{cvData.experience.length+cvData.projects.length+cvData.notes.length+cvData.journal.length}</span></button>
      {cvData.tags.map(t=><button key={t} className={active===t?'active':''} onClick={()=>setActive(t)}>{tagLabels[t]} <span>{counts[t]}</span></button>)}
    </div></div>
    <div className="sidebar-block terminal-reveal"><h2>CORE COMPETENCIES</h2>{Object.entries(cvData.competencies).map(([group,list])=><div className="competency" key={group}><h3>{group}</h3><ul>{list.map(x=><li key={x}>{x}</li>)}</ul></div>)}</div>
    <div className="sidebar-block terminal-reveal"><h2>EDUCATION</h2>{cvData.education.map(e=><div className="edu" key={e.name}><time>{e.dates}</time><strong>{e.name}</strong><span>{e.org}</span></div>)}</div>
    <div className="sidebar-block terminal-reveal"><h2>CERTIFICATIONS</h2><ul className="certs">{cvData.certifications.map(c=><li key={c}>{c}</li>)}</ul></div>
    <div className="sidebar-block contact-card terminal-reveal" id="contact"><h2>QUICK CONTACT</h2><p>Open to Fintech Operations, Product Operations, and Digital Banking roles.</p><a href={`mailto:${cvData.person.email}`}><Mail size={15}/> Email Martin</a><button onClick={()=>navigator.clipboard.writeText(cvData.person.email)}><Copy size={15}/> Copy email</button></div>
  </aside>
}

export function TerminalShell({open,setOpen}:{open:boolean;setOpen:(v:boolean)=>void}) {
  const [command,setCommand]=useState(''); const [output,setOutput]=useState('Type help for commands, or use the quick chips below.')
  const input=useRef<HTMLInputElement>(null)
  useEffect(()=>{const onKey=(e:KeyboardEvent)=>{if((e.key==='/'&&document.activeElement?.tagName!='INPUT')||(e.metaKey&&e.key.toLowerCase()==='k')){e.preventDefault();setOpen(true);setTimeout(()=>input.current?.focus(),0)}};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[setOpen])
  const run=(raw:string)=>{
    const cmd=raw.trim().toLowerCase();setCommand('')
    if(!cmd||cmd==='help')setOutput('Commands: whoami · experience --summary · stack · projects · journal · contact · theme · open <section> · clear')
    else if(cmd==='whoami')setOutput('Martin Owino — technologist, bank operations leader, and systems builder.')
    else if(cmd==='experience --summary')setOutput('Acting Head Teller at I&M Bank; Operations Officer at I&M Bank; 300-person field team leader at APHRC; field interviewer; contact center agent.')
    else if(cmd==='stack')setOutput('Operations: AML/KYC, vault governance, reconciliation, audit controls. Product: journey diagnosis, digital adoption, retention. Tech: software development, cloud, CAPI/SurveyCTO/REDCap.')
    else if(cmd==='projects')setOutput('Gather — live custom-print studio. Branch Journey Diagnostic — operating lens for customer friction and back-office failure.')
    else if(cmd==='journal')setOutput('Journal: short notable entries on operations, controls, leadership, product, and live software delivery.')
    else if(cmd==='contact')setOutput(`${cvData.person.email} · ${cvData.person.phone} · Nairobi / EMEA`)
    else if(cmd==='theme')setOutput('Use the Dark/Light toggle in the top bar.')
    else if(cmd.startsWith('open ')){const section=cmd.slice(5);const id=['about','experience','projects','journal','notes','contact'].includes(section)?section:'about';document.getElementById(id)?.scrollIntoView({behavior:'smooth'});setOutput(`Opened ${id}.`)}
    else if(cmd==='clear')setOutput('Terminal cleared.')
    else setOutput(`Command not found: ${raw}. Type help.`)
  }

  const chips=['whoami','experience --summary','stack','contact']
  return <>
    <button className="terminal-fab" onClick={()=>setOpen(!open)} aria-label="Toggle terminal"><Terminal size={18}/><span>Terminal</span><kbd>/</kbd></button>
    <div className={`terminal-drawer ${open?'open':''}`}>
      <div className="terminal-top"><span><i></i><i></i><i></i></span><strong>martin@cv: ~/</strong><button onClick={()=>setOpen(false)}>×</button></div>
      <div className="terminal-body"><p className="terminal-output">{output}</p><div className="terminal-chips">{chips.map(c=><button key={c} onClick={()=>run(c)}>{c}</button>)}</div>
        <form onSubmit={e=>{e.preventDefault();run(command)}}><label htmlFor="terminal-command">martin@cv:~$</label><input ref={input} id="terminal-command" value={command} onChange={e=>setCommand(e.target.value)} autoComplete="off" placeholder="type help"/><Search size={14}/></form>
      </div>
    </div>
  </>
}

export function RecommendationForm() {
  const submit=(event:FormEvent<HTMLFormElement>)=>{
    event.preventDefault()
    const data=new FormData(event.currentTarget)
    const name=String(data.get('name')||'A visitor')
    const relationship=String(data.get('relationship')||'Professional contact')
    const comment=String(data.get('comment')||'')
    const subject=encodeURIComponent(`Recommendation for Martin Owino — ${name}`)
    const body=encodeURIComponent(`Name: ${name}\nRelationship: ${relationship}\n\nComment:\n${comment}`)
    window.location.href=`mailto:martinodongo821@gmail.com?subject=${subject}&body=${body}`
  }
  return <section id="recommendations" className="recommendations terminal-reveal">
    <div className="recommendation-copy">
      <div className="section-kicker">Recommendations / notes</div>
      <h2>Leave a short note about working with me.</h2>
      <p>People can send a private recommendation or comment by email. I review notes before deciding whether to add them publicly as a testimonial.</p>
    </div>
    <form className="recommendation-form" onSubmit={submit}>
      <label>Your name<input name="name" required autoComplete="name" placeholder="Name"/></label>
      <label>Relationship / role<input name="relationship" required placeholder="Manager, colleague, client…"/></label>
      <label>Your comment<textarea name="comment" required rows={5} placeholder="What was it like working together?"/></label>
      <button type="submit">Send private note <span>↗</span></button>
      <small>Opens your email app. Nothing is posted publicly automatically.</small>
    </form>
  </section>
}
