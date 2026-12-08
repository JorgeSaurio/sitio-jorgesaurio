import { photos } from './data.js'
import Layout from './components/Layout.jsx'
import Section from './components/Section.jsx'
import Gallery from './components/Gallery.jsx'

const navGroups = [
  {
    label: 'Annex',
    links: [{ href: import.meta.env.BASE_URL, label: 'Back to resume' }],
  },
]

export default function PhotographyPage() {
  return (
    <Layout navGroups={navGroups}>
      <Section id="photography" title="Photography">
        <Gallery photos={photos} />
      </Section>
    </Layout>
  )
}
