export default function Section({ id, title, className = '', children }) {
  return (
    <section
      id={id}
      className={`section ${className}`.trim()}
      aria-labelledby={`${id}-title`}
    >
      <h2 id={`${id}-title`} className="section__title">
        {title}
      </h2>
      {children}
    </section>
  )
}
