import { NavLink } from 'react-router-dom'

const left = [
  { to: '/', label: 'Terminal' },
  { to: '/about', label: 'Biography' },
  { to: '/certificates', label: 'Certificates' },
  { to: '/projects', label: 'Projects' },
  { to: '/accounts', label: 'Accounts' },
]
const right = [
  { to: '/skills', label: 'Skills' },
  { to: '/experience', label: 'Experience' },
  { to: '/images', label: 'Images' },
  { to: '/videos', label: 'Videos' },
]

function Item({ to, label }) {
  return (
    <NavLink to={to} end={to === '/'} className={({ isActive }) => (isActive ? 'active' : '')}>
      <img src="/image/folder-icon.png" alt="" width="35" />
      <span>{label}</span>
    </NavLink>
  )
}

export default function SideNav() {
  return (
    <nav>
      <div className="nav-left">{left.map((i) => <Item key={i.to} {...i} />)}</div>
      <div className="nav-right">{right.map((i) => <Item key={i.to} {...i} />)}</div>
    </nav>
  )
}
