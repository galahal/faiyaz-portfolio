import { NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar({dark,setDark}) {
  const [large,size] = useState(localStorage.large === "true");
  const [still,motion] = useState(localStorage.still === "true" || (!localStorage.still && matchMedia("(prefers-reduced-motion: reduce)").matches));
  const {pathname} = useLocation();
  useEffect(()=>{ window.scrollTo({top:0,behavior:"instant"}); },[pathname]);
  useEffect(()=>{
    Object.assign(localStorage,{large,still,theme:dark?"dark":"light"});
    document.documentElement.classList.toggle("still",still);
    document.documentElement.style.fontSize = large?"125%":"100%";
  },[large,still,dark]);
  useEffect(()=>{
    const timer = setTimeout(()=>document.documentElement.classList.remove("theme-change"),550);
    return ()=>clearTimeout(timer);
  },[dark]);
  const [open,toggle] = useState(false);
  useEffect(()=>{
    const close = e => {
      if(e.key === "Escape" || (e.type === "pointerdown" && !e.target.closest(".island"))) toggle(false);
    };
    document.addEventListener("keydown",close);
    document.addEventListener("pointerdown",close);
    return ()=>{
      document.removeEventListener("keydown",close);
      document.removeEventListener("pointerdown",close);
    };
  },[]);
  return <header className="island">
    <NavLink className="signature" to="/" onClick={()=>toggle(false)}>Faiyaz<span>.</span></NavLink>
    <nav id="destinations" className={open?"expanded":""}>
      {Object.entries({"/":"Home","/about":"About","/blogs":"Research","/projects":"Projects","/notes":"Field notes","/contact":"Contact"}).map(([url,label])=>
        <NavLink key={url} to={url} onClick={()=>toggle(false)}>{label}</NavLink>)}
    </nav>
    <a className="cv" data-tip="Open CV" target="_blank" rel="noopener noreferrer" href="/Faiyaz_Morshed_Khan_CV.pdf">CV ↗</a>
    <button data-tip={dark?"Light mode":"Dark mode"} aria-label="Dark mode" aria-pressed={dark} onClick={()=>{ if(!still) document.documentElement.classList.add("theme-change"); setDark(!dark); }}>{dark?"☀":"☾"}</button>
    <button data-tip={large?"Restore":"Enlarge text"} aria-label="Larger text" aria-pressed={large} onClick={()=>size(!large)}>{large?"A−":"A+"}</button>
    <button data-tip={still?"Enable motion":"Reduce motion"} aria-label="Reduce motion" aria-pressed={still} onClick={()=>motion(!still)}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <path d="M3 7h8M1 12h7M4 17h7"/><circle cx="16" cy="12" r="6"/>{still && <path d="M3 3l18 18"/>}
      </svg>
    </button>
    <button className="menu" data-tip={open?"Close menu":"Open menu"} aria-label="Navigation menu" aria-expanded={open} aria-controls="destinations" onClick={()=>toggle(!open)}>{open?"×":"☰"}</button>
  </header>
}


