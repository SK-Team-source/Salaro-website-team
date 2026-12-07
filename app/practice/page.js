import PlainPage from '../components/PlainPage';

export default function PracticePage() {
  return (
    <PlainPage
      active="services"
      pageClass="p-practice"
      eyebrow="Services"
      title="Digital work, explained clearly."
      intro="Salar Golestanian leads the business from the UK, working with an experienced delivery team in India. Together, we plan, design, build and launch websites and digital products."
      sections={[
        {
          title: 'How a project works',
          body: ['We start by understanding your business, your customers and what needs to change. You see the plan and the design before development begins. Our team shares progress as it builds, then prepares the site for launch.'],
          items: [
            'Strategy: Agree the goals, scope and approach before work begins.',
            'Design: Shape and review the main pages and user journeys before development.',
            'Develop: Build the agreed work with regular progress updates and review.',
            'Launch: Prepare the site to go live and agree any further work separately.',
          ],
        },
        {
          title: 'A UK-led business with a team in India',
          body: ['You work directly with Salar in the UK. Our delivery team in India works with him on design, development and project delivery. We agree who is doing what, how we will communicate and what is included before the project starts.'],
        },
      ]}
    />
  );
}
