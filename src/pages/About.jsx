import { about, education, interests } from '../data/content'

export default function About() {
  return (
    <>
      <h2>About Me</h2>
      {about.map((p, i) => <p key={i}>{p}</p>)}

      <h2>Education</h2>
      <ul>
        {education.map((e) => (
          <li key={e.degree}>
            <strong>{e.degree}</strong>
            {e.lines.map((l) => <div key={l}>{l}</div>)}
          </li>
        ))}
      </ul>

      <h2>Interests</h2>
      <ul>
        {interests.map((g) => (
          <li key={g.group}>
            <strong>{g.group}</strong>
            {g.items.map((i) => <div key={i}>{i}</div>)}
          </li>
        ))}
      </ul>
    </>
  )
}
