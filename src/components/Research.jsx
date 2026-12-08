export function Publication({ showResearchDetails = false }) {
  return (
    <section className="entry"><h2>Published research</h2><div>
      <h2><a href="https://doi.org/10.1145/3772318.3791250">The Digital Democracy Paradox: When Usability and Literacy Barriers Undermine Inclusive E-Government</a></h2>
      <p>Sabbir Bin Abdul Latif, Shreya Biswas, <strong>Faiyaz Morshed Khan</strong> (corresponding author), Susmita Biswas, Sultan Mehedi Masud, Anika Priodorshinee Mrittika, and Jannatun Noor.</p>
      <p className="text-base">
        <strong>Proceedings of the 2026 CHI Conference on Human Factors in Computing Systems (CHI '26)</strong>
        {" · Conference · "}
        <a className="whitespace-nowrap font-semibold" href="https://portal.core.edu.au/conf-ranks/1053/" target="_blank" rel="noopener noreferrer">[CORE A*]</a>
      </p>
      {showResearchDetails ? <>
      <p>We studied four public services in Bangladesh: e-Passport, BRTA, National ID and Bangladesh Railway eSheba. Across 293 survey responses, higher digital literacy was associated with greater independence. Interviews with 19 mediators and 9 administrators, alongside a heuristic evaluation of the portals, helped explain how complex forms, unclear errors and unreliable servers made tasks harder to complete.</p>
      <p>Our Literacy-Adaptive Usability Framework (LAUF) connects three design priorities: adapting interfaces to different skill levels, supporting people who need assistance and keeping services usable when infrastructure fails.</p>
      <p>We illustrated the framework with <strong><a className="underline underline-offset-4" href="https://civix-ui.vercel.app/" target="_blank" rel="noopener noreferrer">Civix UI</a></strong>, a bilingual interface prototype reviewed by experts. We also proposed <strong>One-Stop Digital Service Centers</strong> where verified helpers could assist applicants with clear fees, limited permissions and a record of each submission.</p>
      </> : <p>Putting public services online can leave some people more dependent on others. Our study of four government portals in Bangladesh examines how digital literacy, interface design and unreliable infrastructure shape who can complete tasks independently.</p>}
      <a className="paper-link" href="https://doi.org/10.1145/3772318.3791250" target="_blank" rel="noopener noreferrer">Paper <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 13 13 3M4 3h9v9"/></svg></a>
      {showResearchDetails && <>
        <a href="/chi-2026.bib" download>Download BibTeX</a>
        <p className="mt-3 text-sm">DOI: <a href="https://doi.org/10.1145/3772318.3791250">10.1145/3772318.3791250</a></p>
      </>}
      </div></section>
  );
}

export default function Research() {
  return <article className="paper research">
    <h1>Research</h1>
    <p>My work examines how digital literacy shapes access to public services in Bangladesh. I combine survey responses, interviews and interface evaluations to understand where people need help and why.</p>
    <Publication showResearchDetails />
    <section className="entry">
      <h2>Research prototypes</h2>
      <div>
        <h3><a href="https://civix-ui.vercel.app/">Civix UI ↗</a></h3>
        <p>These bilingual components demonstrate how a public service can offer simpler forms, larger controls and language switching on low-bandwidth connections. We assessed the prototype through heuristic review and expert feedback. Its effects on task completion in everyday use remain untested.</p>
        <img className="prototype" src="/Projects/civix-ui.png" alt="Civix UI component library" loading="lazy"/>
        <h3><a href="https://epassport-reimagined.vercel.app/register">E-Passport Reimagined ↗</a></h3>
        <p>I rearranged the questions on the passport application form so applicants could enter related details together.</p>
      </div>
    </section>
    <section className="entry">
      <small>Undergraduate thesis<br />BRAC University · 2025</small>
      <div>
        <h2>Exploring Usability Issues of E-Government Websites in Bangladesh and Their Impact on Users with Limited Digital Literacy</h2>
        <p>I examined how people with limited digital literacy navigate government websites in Bangladesh. I focused on how applicants find the right service, understand form instructions and recover from errors.</p>
        <p>I used those findings to prototype a revised e-passport application. I reorganized the sequence of questions and simplified how applicants enter personal information.</p>
        <p>Supervised by Dr. Jannatun Noor Mukta and Anika Priodorshinee Mrittika.</p>
        <div className="refs">
          <a href="https://hdl.handle.net/10361/26608">Thesis ↗</a>


        </div>
      </div>
    </section>
  </article>
}
