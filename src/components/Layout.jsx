import { profile, contact } from '../data.js'
import Header from './Header.jsx'

export default function Layout({ navGroups, children }) {
  return (
    <div className="layout">
      <Header profile={profile} contact={contact} navGroups={navGroups} />
      <main className="content">{children}</main>
      <footer className="footer">
        <small>
          © {new Date().getFullYear()} {profile.name}
        </small>
      </footer>
    </div>
  )
}
