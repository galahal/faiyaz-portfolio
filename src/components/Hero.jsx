import { Publication } from "./Research";
import { useState } from "react";

const email = "faiyaz.mkhan.research@gmail.com";

function EmailRow() {
  const [status, setStatus] = useState("");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied!");
    } catch {
      setStatus("Select the address to copy it manually.");
    }
  }
  return <div className="email-row">
    <a href={"mailto:" + email}>{email}</a>
    <button type="button" aria-label="Copy email" onClick={copyEmail} onBlur={()=>setStatus("")}>
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h1"/>
      </svg>
    </button>
    <span role="status">{status}</span>
  </div>
}
import { Link } from "react-router-dom";


export default function Hero(){
  return <div className="paper">
    <section className="intro">
      <img src="/Faiyaz CV Photo.png" alt="Faiyaz Morshed Khan"/>
      <div>
      <h1>Faiyaz Morshed Khan</h1>
      <p>I’m a human–computer interaction (HCI) researcher based in Dhaka, Bangladesh. I study who can use online public services independently, who relies on assistance, and how the design of those services shapes both experiences.</p>
      <p>I earned my B.Sc. in Computer Science and Engineering from BRAC University in 2025. For my undergraduate thesis, I studied how people with limited digital literacy navigate government websites in Bangladesh. In E-Passport Reimagined, I reorganized the application form to make it easier to enter personal information.</p>
      <p>I also build software, and I like to bring research questions into the interfaces I design. One question that interests me is how AI can explain an unfamiliar task in language that makes sense to the person doing it. I hope to pursue a PhD in HCI and human-centered AI.</p>
      <div className="refs">
        <a href="/Faiyaz_Morshed_Khan_CV.pdf" download>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/></svg>
          Download CV
        </a>
        <a href="https://scholar.google.com/citations?user=KzDyD5kAAAAJ&hl=en&oi=ao" aria-label="Google Scholar" target="_blank" rel="noopener noreferrer">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M1 8 10 1h12v2h-2v9l-1 2-1-2V3h-5l3 5H1Z"/>
            <g fill="none" stroke="currentColor" strokeWidth="1.6"><ellipse cx="10" cy="10" rx="4" ry="4.5" transform="rotate(-25 10 10)"/><path d="M12 14q-2 1.5 1 3.3c6 4.5-2 6.8-6 5-4-2-1-5.5 5-5.5"/></g></svg>
        </a>
        <a href="https://www.researchgate.net/profile/Faiyaz-Khan-6" aria-label="ResearchGate" target="_blank" rel="noopener noreferrer">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><rect x="1" y="1" width="22" height="22" rx="5"/>
            <g fill="none" stroke="var(--badge-ink,#fff)" strokeWidth="1.7"><path d="M6 19V8h3.5a3 3 0 0 1 0 6H6m4 0 3.5 5"/><path strokeWidth="1.3" d="M19.5 6a3 3 0 1 0 0 4.5V8.3H17"/></g></svg>
        </a>
        <a href="https://orcid.org/0009-0005-8167-043X" aria-label="ORCID">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24M6 8h1.8v10H6zm.9-3.6a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2M10 8h4a5 5 0 0 1 0 10h-4zm1.8 1.6v6.8H14a3.4 3.4 0 0 0 0-6.8z"/></svg>
        </a>
        <a href="https://github.com/galahal" aria-label="GitHub">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
        </a>
        <a href="https://www.linkedin.com/in/faiyazmorshedkhan/" aria-label="LinkedIn">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
        </a>
      </div><EmailRow /></div>
    </section>
    <section className="entry updates">
      <h2>News &amp; updates</h2>
      <ul>
        <li><time dateTime="2026-04">Apr 2026</time><span>I attended CHI in Barcelona. <Link to="/notes/barcelona">Conference photos →</Link></span></li>
        <li><time dateTime="2026-04">Apr 2026</time><span>Our paper <Link to="/research">The Digital Democracy Paradox</Link> appeared in the CHI 2026 proceedings.</span></li>
        <li><time dateTime="2025-09">Sep 2025</time><span>I completed my B.Sc. in Computer Science and Engineering at <Link to="/notes/graduation">BRAC University</Link>.</span></li>
      </ul>
    </section>
    <Publication />
    <section className="entry">
      <h2>Research interests</h2>
      <div>
        <p><strong>Digital accessibility.</strong> I’m interested in how language, limited bandwidth and confidence with technology shape access to public services in Bangladesh.</p>
        <p><strong>Human-centered AI and large language models (LLMs).</strong> I’m interested in how LLMs can adapt explanations to a person’s needs. In healthcare and well-being, I’m curious about how people decide when to trust an AI-generated answer and when to seek human advice.</p>
        <p><strong>Agentic AI.</strong> I’m interested in how people can guide and supervise AI agents that act on their behalf. For example, an agent could help fill out a public service application while letting the applicant review and correct each step before submission.</p>
      </div>
    </section>
    <section className="entry">
      <h2>Research methods</h2>
      <div>
        <p>Mixed-methods research, heuristic evaluation, usability analysis, interface prototyping and accessible component design.</p>
      </div>
    </section>

  </div>
}

