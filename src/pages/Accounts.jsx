import { accounts } from '../data/content'

export default function Accounts() {
  return (
    <>
      <h2>Accounts</h2>
      <ul>
        {accounts.map((a) => (
          <li key={a.name}>
            <strong><a href={a.url} target="_blank" rel="noreferrer">{a.name}</a></strong>
          </li>
        ))}
      </ul>
    </>
  )
}
