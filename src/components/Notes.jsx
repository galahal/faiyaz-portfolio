import { Link, useParams } from "react-router-dom";
import graduation from "../assets/profile.jpg";

const photos = [
  [3,"The Digital Democracy Paradox at CHI 2026","Our title slide at the conference in Barcelona. We studied why putting public services online can widen gaps in access when people have different levels of digital literacy."],
  [1,"Together at the CHI sign","Our group at CCIB Barcelona, the venue for CHI 2026."],
  [0,"My turn at the sign","I had to get one on my own, too."],
  [4,"HCI/ICTD researchers from Bangladesh","A group selfie with fellow researchers in Barcelona."],
  [2,"A view from the stands","A break from CHI and a chance to wear my Barça shirt in Barcelona."]
];
const src = id => '/images/barcelona-26/'+id+'.webp';


const stories = [
  {slug:"barcelona", date:"April 2026", title:"Barcelona, between sessions", image:src(3),
    intro:"One of the most valuable parts of CHI 2026 in Barcelona was meeting researchers from around the world who share my interest in making technology more accessible. Hearing how they approach similar challenges in their own communities gave me a fresh perspective on my work in Bangladesh."},
  {slug:"graduation", date:"September 2025", title:"Graduating from BRAC University", image:graduation,
    intro:"I completed my B.Sc. in Computer Science and Engineering at BRAC University in Dhaka.",
    body:[
      "One thing I valued about studying CSE at BRAC University was the range of problems I got to work on. Programming a puzzle game taught me to reason through each step of an algorithm. Building a solar tracker meant figuring out how my code would respond to changes in the physical world.",
      "By my final year, I was especially drawn to problems where I couldn’t judge a solution from the code alone. I wanted to understand how people made sense of the interfaces I built. That curiosity drew me to human–computer interaction and is a big part of why I want to pursue a PhD in HCI and human-centered AI."
    ]},
  {slug:"thesis", date:"June 2025", title:"Completing my undergraduate thesis", image:"/images/thesis-photo.jpg",
    intro:"My thesis explored how people with limited digital literacy navigate government websites in Bangladesh.",
    body:[
      "Working on my thesis made me more aware of what I take for granted as a developer. When I looked at a passport application form, I knew how the fields fit together. Someone applying for the first time had to work that out from the instructions on the screen.",
      "I built a prototype to try a different order for the questions. The harder part was figuring out how I would know whether that change helped someone complete the form independently. That distinction between a design idea and the evidence for it is what stayed with me.",
      "I want to continue this work in graduate school, studying how people with different levels of digital literacy use public services and testing designs with the people who rely on them."
    ]}
];

export default function Notes(){
  const {slug} = useParams();
  const story = stories.find(item=>item.slug===slug);
  if (!story) return <article className="paper research">
    <h1>Field notes</h1>
    {stories.map(item=><section className="entry story" key={item.slug}>
      <Link to={item.slug} aria-label={item.title}><img src={item.image} alt="" /></Link>
      <div><small>{item.date}</small><h2><Link to={item.slug}>{item.title}</Link></h2>
        <p>{item.intro}</p><Link to={item.slug}>Read more →</Link></div>
    </section>)}
  </article>;
  return <article className="paper journal">
    <Link to="/notes">← Field notes</Link> · <small>{story.date}</small>
    <h1>{story.title}</h1><p>{story.intro}</p>
    {slug==="barcelona" ? photos.map(([id,title,caption])=><figure key={id}>
      <a href={src(id)}><img loading="lazy" src={src(id)} alt={title}/></a>
      <figcaption><h2>{title}</h2>{caption}</figcaption>
    </figure>) : <>
      <img className="milestone" src={story.image} alt={story.title}/>
      {story.body.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
    </>}
    <Link to="/research">Explore the research →</Link>
  </article>
}
