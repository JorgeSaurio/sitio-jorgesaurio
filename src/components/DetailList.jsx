export default function DetailList({ items }) {
  return (
    <ul className="entries">
      {items.map((item) => (
        <li key={item.title} className="entry">
          <div className="entry__head">
            <h3 className="entry__title">{item.title}</h3>
            {item.period && <span className="entry__period">{item.period}</span>}
          </div>
          {item.org && <p className="entry__org">{item.org}</p>}
          <p className="entry__detail">{item.detail}</p>
        </li>
      ))}
    </ul>
  )
}
