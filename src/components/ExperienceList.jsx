function Points({ points }) {
  return (
    <ul className="points">
      {points.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
  )
}

export default function ExperienceList({ items }) {
  return (
    <ol className="entries">
      {items.map((job) => (
        <li key={`${job.org}-${job.period}`} className="entry">
          <div className="entry__head">
            <h3 className="entry__title">{job.role}</h3>
            <span className="entry__period">{job.period}</span>
          </div>
          <p className="entry__org">{job.org}</p>

          {job.points && <Points points={job.points} />}

          {job.projects?.map((project) => (
            <div key={project.name} className="project">
              <div className="entry__head">
                <h4 className="project__name">{project.name}</h4>
                <span className="entry__period">{project.period}</span>
              </div>
              <Points points={project.points} />
            </div>
          ))}
        </li>
      ))}
    </ol>
  )
}
