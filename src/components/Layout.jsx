import { Link, Outlet, useLocation } from 'react-router-dom'
import { profile } from '../data/content'
import SideNav from './SideNav.jsx'

export default function Layout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  return (
    <>
      <header>
        <h1><Link to="/">{profile.name}</Link></h1>
        <h3>{profile.title}</h3>
      </header>
      <SideNav />
      <main className={isHome ? 'wide' : ''}>
        <Outlet />
      </main>
    </>
  )
}
