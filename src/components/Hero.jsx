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


const photos = [
  [3,"Our paper on the conference screen","Our study began with a question about public services in Bangladesh. When a payment fails, how do you know whether it’s safe to try again? Our interviews showed why people often turn to someone they trust."],
  [1,"Together at the CHI sign","A group portrait in the conference hall, with the three bright letters that appear throughout my Barcelona album."],
  [0,"My turn at the sign","A solo photograph from the same spot, with the bustle of the conference in the background."],
  [4,"A group selfie in Barcelona","Away from the presentation room, a different record of the trip and the people who shared it."],
  [2,"A view from the stands","One last frame from outside the conference. In a Barça shirt, looking out over the pitch in Barcelona."]
];
const src = id => '/images/barcelona-26/'+id+'.webp';

export function Notes(){
  return <article className="paper journal">
    <small>Field notes · April 2026</small><h1>Barcelona, between sessions</h1>
    <p>Five photographs from my trip to Spain for ACM CHI 2026, where our team’s work on digital public services in Bangladesh was presented.</p>
    {photos.map(([id,title,caption])=><figure key={id}>
      <a href={src(id)}><img loading="lazy" src={src(id)} alt={title}/></a>
      <figcaption><h2>{title}</h2>{caption}</figcaption>
    </figure>)}
    <Link to="/blogs">Explore the research →</Link>
  </article>
}

export default function Hero(){
  return <div className="paper">
    <section className="intro">
      <img src="/Faiyaz CV Photo.png" alt="Faiyaz Morshed Khan"/>
      <div>
      <h1>Faiyaz Morshed Khan</h1>
      <p>I’m a human–computer interaction (HCI) researcher based in Dhaka, Bangladesh. I study how people use online public services, especially when a confusing form or a failed payment leaves them unsure what to do next.</p>
      <p>I earned my B.Sc. in Computer Science and Engineering from BRAC University in 2025. For my undergraduate thesis, I studied how people with limited digital literacy navigate government websites in Bangladesh. I used those findings to redesign the passport application process. My collaborators and I published our research at ACM CHI 2026.</p>
      <p>I also build software, and I like to bring research questions into the interfaces I design. One question that interests me is how AI can explain an unfamiliar task in language that makes sense to the person doing it.</p>
      <div className="refs">
        <a href="/Faiyaz_Morshed_Khan_CV.pdf" download>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/></svg>
          Download CV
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
    <section className="entry"><small>Published research<br/>ACM CHI ’26</small><div>
      <h2><a href="https://doi.org/10.1145/3772318.3791250">The Digital Democracy Paradox: When Usability and Literacy Barriers Undermine Inclusive E-Government</a></h2>
      <p>Sabbir Bin Abdul Latif, Shreya Biswas, <strong>Faiyaz Morshed Khan</strong> (corresponding author), Susmita Biswas, Mehedi Masud, Anika Priodorshinee Mrittika, and Jannatun Noor.</p>
      <p><em>Proceedings of the 2026 CHI Conference on Human Factors in Computing Systems, ACM.</em></p>
      <p>Digital literacy predicted whether people could complete government tasks independently. A failed payment, for example, could leave applicants afraid to try again. Our Literacy-Adaptive Usability Framework (LAUF) describes how public websites can offer assistance while keeping applicants in control.</p>
      <p>I applied these ideas in <strong>Civix UI</strong>, a library of bilingual components designed for limited bandwidth. I also redesigned the <strong>e-passport application</strong>, changing the order of form fields to make information easier to enter.</p>
      <a className="paper-link" href="https://doi.org/10.1145/3772318.3791250" target="_blank" rel="noopener noreferrer">Paper <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 13 13 3M4 3h9v9"/></svg></a>
      <Link to="/blogs">Research and thesis →</Link></div></section>
    <section className="entry">
      <h2>Research interests</h2>
      <div>
        <p><strong>Digital accessibility.</strong> What makes someone ask for help halfway through an online application? I’m interested in how language, limited bandwidth and confidence with technology shape access to public services in Bangladesh.</p>
        <p><strong>Human-centered AI.</strong> I’m interested in how large language models can tailor explanations to a person’s needs. In healthcare and well-being, I’m particularly interested in how people judge when to trust an AI-generated answer and when to seek human advice.</p>
      </div>
    </section>
    <section className="entry">
      <h2>Research methods</h2>
      <div>
        <p>I combine surveys, interviews and heuristic evaluation. In our study of government websites, 293 survey responses helped us examine who could complete tasks independently. Interviews with 28 administrators and intermediaries helped explain why failed payments and fear of irreversible mistakes led people to seek help.</p>
        <p>I also review interfaces against usability principles and turn the barriers I identify into design changes, from individual form components to complete application flows.</p>
      </div>
    </section>

  </div>
}
