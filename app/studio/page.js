import PlainPage from '../components/PlainPage';

export default function StudioPage() {
  return (
    <PlainPage
      active="about"
      pageClass="p-studio"
      eyebrow="About Salaro"
      title="A UK-led consultancy, working as one team."
      intro="Salar Golestanian leads the business from Guildford, Surrey. Our delivery team in India works with him to plan and deliver websites and digital products."
      sections={[
        {
          title: 'Who you work with',
          body: ['You speak directly with Salar about your goals, priorities and decisions. The delivery team in India works on the design and development, with clear handovers and regular updates.'],
        },
        {
          title: 'How we work',
          body: ['We keep communication direct, explain decisions in plain language and agree scope before building. You can see progress and discuss changes as the work moves forward.'],
        },
      ]}
    />
  );
}
