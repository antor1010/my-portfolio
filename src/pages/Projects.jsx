import { projects } from '../data/content'

function ProjectCard({ p }) {
  return (
    <li>
      <strong>{p.title}</strong>
      {p.website ? (
        <p>Website: <a href={p.website} target="_blank" rel="noreferrer">See The Website</a></p>
      ) : p.slug === 'portfolio' ? (
        <p>Website: <b>You are Here</b></p>
      ) : null}
      {p.github && <p>Github: <a href={p.github} target="_blank" rel="noreferrer">See The Code</a></p>}
      <p>
        {p.description}
        {p.collab && <> <a href={p.collab.url} target="_blank" rel="noreferrer">{p.collab.name}</a>.</>}
      </p>
    </li>
  )
}

export default function Projects() {
  return (
    <>
      {projects.map((cat) => (
        <section key={cat.category}>
          <h2>{cat.category}</h2>
          <ul>{cat.items.map((p) => <ProjectCard key={p.slug} p={p} />)}</ul>
        </section>
      ))}
    </>
  )
}
