import { profile, experience, skills, education, recognition, languages } from './data.js'
import Layout from './components/Layout.jsx'
import Section from './components/Section.jsx'
import ExperienceList from './components/ExperienceList.jsx'
import DetailList from './components/DetailList.jsx'

const navGroups = [
  {
    label: 'Resume',
    links: [
      { href: '#about', label: 'About' },
      { href: '#experience', label: 'Experience' },
      { href: '#skills', label: 'Skills' },
      { href: '#education', label: 'Education' },
      { href: '#recognition', label: 'Recognition' },
    ],
  },
  {
    label: 'Annex',
    links: [{ href: `${import.meta.env.BASE_URL}photography/`, label: 'Photography' }],
  },
]

export default function App() {
  return (
    <Layout navGroups={navGroups}>
      <div className="resume">
        <Section id="about" title="About">
          {profile.summary.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="muted">{languages}</p>
        </Section>

        <Section id="experience" title="Experience">
          <ExperienceList items={experience} />
        </Section>

        <Section id="skills" title="Skills">
          <dl className="skills">
            {skills.map(({ group, items }) => (
              <div key={group} className="skills__row">
                <dt>{group}</dt>
                <dd>{items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" title="Education">
          <DetailList items={education} />
        </Section>

        <Section id="recognition" title="Recognition">
          <DetailList items={recognition} />
        </Section>
      </div>
    </Layout>
  )
}
