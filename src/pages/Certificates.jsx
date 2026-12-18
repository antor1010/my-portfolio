import { certificates } from '../data/content'

export default function Certificates() {
  return (
    <>
      <h2>Certificates</h2>
      {certificates.map((c) => (
        <section key={c.issuer}>
          <h2>{c.issuer}</h2>
          <ul>
            {c.items.map((i) => (
              <li key={i.url}>
                <a href={i.url} target="_blank" rel="noreferrer">{i.name}</a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
