export default function Header({ profile, contact, navGroups }) {
  return (
    <header className="header">
      <h1 className="header__name">{profile.name}</h1>
      <p className="header__role">{profile.role}</p>
      <p className="muted">{profile.location}</p>

      <ul className="header__contact">
        <li>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </li>
        {contact.links.map((link) => (
          <li key={link.label}>
            <a href={link.url} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <nav className="nav" aria-label="Sections">
        {navGroups.map((group) => (
          <div key={group.label} className="nav__group">
            <p className="nav__label">{group.label}</p>
            <ul>
              {group.links.map(({ href, label }) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </header>
  )
}
