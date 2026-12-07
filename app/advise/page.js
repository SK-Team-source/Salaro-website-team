import PlainPage from '../components/PlainPage';

export default function AdvisePage() {
  return (
    <PlainPage
      active="services"
      pageClass="pg-advise"
      eyebrow="Digital advice"
      title="Get a clear view before you commit."
      intro="Salar Golestanian leads the work from the UK, with delivery support from our team in India. We help businesses decide what to build, improve or leave as it is."
      sections={[
        {
          title: 'What we can help with',
          body: ['We can review a planned website or platform change, help make sense of a technical problem, or give your team an independent view of the next steps.'],
          items: [
            'Plan: Clarify the goals, constraints and possible approaches.',
            'Review: Look at an existing website, product or delivery process.',
            'Recommend: Set out practical next steps in plain language.',
          ],
        },
        {
          title: 'A practical first conversation',
          body: ['Tell us what you are considering and what you are unsure about. We will discuss whether our experience is a fit and agree the scope and fee before any advisory work begins.'],
        },
      ]}
    />
  );
}
