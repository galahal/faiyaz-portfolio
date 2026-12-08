import { Link, useParams } from "react-router-dom";
import graduation from "../assets/profile.jpg";

const photos = [
  [3,"The Digital Democracy Paradox at CHI 2026","Our title slide at the conference in Barcelona. We studied why putting public services online can widen gaps in access when people have different levels of digital literacy."],
  [1,"Together at the CHI sign","Our group at CCIB Barcelona, the venue for CHI 2026."],
  [0,"My turn at the sign","I had to get one on my own, too."],
  [4,"HCI/ICTD researchers from Bangladesh","A group selfie with fellow researchers in Barcelona."],
  [2,"A view from the stands","One last frame from outside the conference. In a Barça shirt, looking out over the pitch in Barcelona."]
];
const src = id => '/images/barcelona-26/'+id+'.webp';


const stories = [
  {slug:"barcelona", date:"April 2026", title:"Barcelona, between sessions", image:src(3),
    intro:"Five photographs from my trip to Spain for CHI 2026, from the conference hall at CCIB to the stands at the stadium."},
  {slug:"graduation", date:"September 2025", title:"Graduating from BRAC University", image:graduation,
    intro:"I completed my B.Sc. in Computer Science and Engineering at BRAC University in Dhaka.",
    body:"My final year brought two parts of my degree together. I was building web interfaces and studying what happens when people try to use them to access public services."},
  {slug:"thesis", date:"June 2025", title:"Completing my undergraduate thesis", image:"/images/thesis-photo.jpg",
    intro:"My thesis explored how people with limited digital literacy navigate government websites in Bangladesh.",
    body:"One way I explored the problem was to redesign the passport application form. I looked at the order of the questions and how applicants enter information, then built a prototype to show a different flow."}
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
      <p>{story.body}</p>
    </>}
    <Link to="/research">Explore the research →</Link>
  </article>
}
