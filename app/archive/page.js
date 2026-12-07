import PlainPage from '../components/PlainPage';

export default function ArchivePage() {
  return (
    <PlainPage
      active="work"
      pageClass="pg-archive"
      eyebrow="Our work"
      title="Project archive."
      intro="We are preparing older project details for publication. For current examples and case studies, visit our work page."
      ctaHref="/work"
      ctaLabel="View current case studies"
      sections={[
        {
          title: 'Selected case studies',
          body: ['Project names and descriptions will be added here after they have been reviewed and approved for publication.'],
        },
      ]}
    />
  );
}
