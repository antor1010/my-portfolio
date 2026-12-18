import { experience } from '../data/content'

export default function Experience() {
  return (
    <>
      <h2>Experience</h2>
      <ul>
        {experience.map((e) => (
          <li key={e.role}>
            <strong>{e.role}</strong>
            {e.details.map((d) => <div key={d}>{d}</div>)}
          </li>
        ))}
      </ul>
    </>
  )
}
