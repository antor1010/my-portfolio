import { skills } from '../data/content'

export default function Skills() {
  return (
    <>
      <h2>Skills</h2>
      <ul>
        {skills.map((g) => (
          <li key={g.group}>
            <strong>{g.group}</strong>
            {g.items.map((i) => <div key={i}>{i}</div>)}
          </li>
        ))}
      </ul>
    </>
  )
}
