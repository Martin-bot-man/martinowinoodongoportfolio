import { useEffect, useState } from 'react'
import { CvHeader, ExperienceList, JournalList, NotesList, ProjectGrid, TagSidebar, TerminalShell } from './components/CvComponents'
import type { CvTag } from './data/cvData'

export default function App(){
  const [dark,setDark]=useState(false); const [active,setActive]=useState<CvTag|'all'>('all'); const [open,setOpen]=useState(false)
  useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';document.querySelector('meta[name="theme-color"]')?.setAttribute('content',dark?'#07111f':'#f4f1e8')},[dark])
  useEffect(()=>{
    const targets=document.querySelectorAll('.terminal-reveal')
    targets.forEach(target=>target.classList.add('terminal-pending'))
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('terminal-loaded')
          entry.target.classList.remove('terminal-pending')
          observer.unobserve(entry.target)
        }
      })
    },{threshold:.08,rootMargin:'0px 0px -8% 0px'})
    targets.forEach(target=>observer.observe(target))
    return()=>observer.disconnect()
  },[])
  return <div id="top" className="page-terminal">
    <CvHeader dark={dark} setDark={setDark}/>
    <div className="cv-layout">
      <main><ExperienceList active={active}/><ProjectGrid active={active}/><JournalList active={active}/><NotesList active={active}/></main>
      <TagSidebar active={active} setActive={setActive}/>
    </div>
    <footer><span>martinowino.cv / 2027</span><a href="#top">↑ back to top</a><span>Made in Nairobi · updated Jan 2027</span></footer>
    <TerminalShell open={open} setOpen={setOpen}/>
  </div>
}
