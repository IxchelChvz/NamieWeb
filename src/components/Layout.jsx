import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx'

export default function Layout() {
  return (
    <>
    <Navbar />
      <main className="flex flex-col w-full">
          <Outlet />
      </main>
    </>
  )
}
